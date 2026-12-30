const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const Goal = require('../models/Goal');
const { forecast } = require('../services/expensePrediction');
const { calculateGoalMetrics } = require('../services/financeCalculations');
const { isValidDate } = require('../utils/validation');

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
const MAX_TREND_DAYS = 3660;

function addDays(date, days) {
  const value = new Date(`${date}T00:00:00.000Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function startOfWeek(date) {
  const value = new Date(`${date}T00:00:00.000Z`);
  const daysSinceMonday = (value.getUTCDay() + 6) % 7;
  return addDays(date, -daysSinceMonday);
}

function roundAmount(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function buildExpenseTrend(transactions, startDate, endDate, granularity) {
  const dailyTotals = new Map();
  for (const transaction of transactions) {
    if (transaction.type !== 'expense' || transaction.date < startDate || transaction.date > endDate) continue;
    dailyTotals.set(transaction.date, (dailyTotals.get(transaction.date) || 0) + transaction.amount);
  }

  const dayCount = Math.round(
    (new Date(`${endDate}T00:00:00.000Z`) - new Date(`${startDate}T00:00:00.000Z`)) / DAY_IN_MILLISECONDS
  ) + 1;
  const totalExpenses = roundAmount([...dailyTotals.values()].reduce((total, amount) => total + amount, 0));
  const highest = [...dailyTotals.entries()]
    .filter(([date, amount]) => date >= startDate && date <= endDate && amount > 0)
    .sort(([firstDate, firstAmount], [secondDate, secondAmount]) => secondAmount - firstAmount || firstDate.localeCompare(secondDate))[0];

  let series;
  if (granularity === 'daily') {
    series = [];
    for (let date = startDate; date <= endDate; date = addDays(date, 1)) {
      series.push({ date, amount: roundAmount(dailyTotals.get(date) || 0) });
    }
  } else {
    series = [];
    for (let weekStart = startOfWeek(startDate); weekStart <= endDate; weekStart = addDays(weekStart, 7)) {
      const weekEnd = addDays(weekStart, 6);
      let amount = 0;
      for (let date = weekStart < startDate ? startDate : weekStart; date <= weekEnd && date <= endDate; date = addDays(date, 1)) {
        amount += dailyTotals.get(date) || 0;
      }
      series.push({ startDate: weekStart, endDate: weekEnd, amount: roundAmount(amount) });
    }
  }

  return {
    granularity,
    startDate,
    endDate,
    dayCount,
    totalExpenses,
    averageDailyExpense: roundAmount(totalExpenses / dayCount),
    highestSpendingDay: highest
      ? { date: highest[0], amount: roundAmount(highest[1]) }
      : null,
    series
  };
}

function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function lastMonths(count, from = new Date()) {
  const months = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    months.push(monthKey(new Date(from.getFullYear(), from.getMonth() - offset, 1)));
  }
  return months;
}

function calculateSeries(transactions, months) {
  const monthly = new Map(months.map((month) => [month, { month, income: 0, expenses: 0 }]));
  const categoriesByMonth = new Map();
  const allCategoryTotals = new Map();
  let totalIncome = 0;
  let totalExpenses = 0;

  for (const transaction of transactions) {
    const month = transaction.date.slice(0, 7);
    if (transaction.type === 'income') totalIncome += transaction.amount;
    else {
      totalExpenses += transaction.amount;
      allCategoryTotals.set(transaction.category, (allCategoryTotals.get(transaction.category) || 0) + transaction.amount);
    }
    const monthEntry = monthly.get(month);
    if (!monthEntry) continue;
    if (transaction.type === 'income') monthEntry.income += transaction.amount;
    else {
      monthEntry.expenses += transaction.amount;
      if (!categoriesByMonth.has(transaction.category)) {
        categoriesByMonth.set(transaction.category, new Map(months.map((item) => [item, 0])));
      }
      const monthTotals = categoriesByMonth.get(transaction.category);
      monthTotals.set(month, monthTotals.get(month) + transaction.amount);
    }
  }

  const categories = [...allCategoryTotals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((first, second) => second.amount - first.amount);
  const monthlyOverview = [...monthly.values()].map((item) => ({
    ...item,
    balance: item.income - item.expenses
  }));
  const expenseSeries = monthlyOverview.map((item) => item.expenses);
  const categoryPredictions = [...categoriesByMonth.entries()]
    .map(([category, values]) => ({ category, ...forecast(months.map((month) => values.get(month))) }))
    .filter((item) => item.available);

  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    transactionCount: transactions.length,
    expensesByCategory: categories,
    highestSpendingCategory: categories[0] || null,
    averageMonthlyExpenses: Math.round((expenseSeries.reduce((sum, amount) => sum + amount, 0) / months.length) * 100) / 100,
    monthlyOverview,
    prediction: {
      nextMonth: forecast(expenseSeries),
      categoryPredictions,
      estimatesOnly: true
    }
  };
}

async function getAnalytics(request, response) {
  const months = lastMonths(6);
  const [transactions, budgets, goals] = await Promise.all([
    Transaction.find({ userId: request.userId }).select('type amount category date').lean(),
    Budget.find({ userId: request.userId, month: months[months.length - 1] }).lean(),
    Goal.find({ userId: request.userId }).select('name targetAmount currentAmount targetDate').lean()
  ]);
  const totals = calculateSeries(transactions, months);
  const overallBudget = budgets.find((budget) => budget.category === 'All categories');
  const categoryBudgets = budgets.filter((budget) => budget.category !== 'All categories');
  const budgetLimit = overallBudget
    ? overallBudget.amount
    : categoryBudgets.reduce((sum, budget) => sum + budget.amount, 0);
  const currentMonthSpending = overallBudget
    ? totals.monthlyOverview[totals.monthlyOverview.length - 1].expenses
    : categoryBudgets.reduce((sum, budget) => sum + transactions
      .filter((transaction) => transaction.type === 'expense'
        && transaction.date.startsWith(months[months.length - 1])
        && transaction.category === budget.category)
      .reduce((categoryTotal, transaction) => categoryTotal + transaction.amount, 0), 0);

  return response.json({
    ...totals,
    budgetUtilization: {
      month: months[months.length - 1],
      amount: budgetLimit,
      spent: currentMonthSpending,
      percent: budgetLimit ? Math.round((currentMonthSpending / budgetLimit) * 1000) / 10 : 0
    },
    savingsGoals: goals.map((goal) => ({
      ...goal,
      ...calculateGoalMetrics(goal.targetAmount, goal.currentAmount)
    }))
  });
}

async function getExpenseTrends(request, response) {
  const { startDate, endDate, granularity } = request.query;
  if (!['daily', 'weekly'].includes(granularity)) {
    return response.status(400).json({ message: 'Choose daily or weekly expense trends.' });
  }
  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    return response.status(400).json({ message: 'Enter valid start and end dates in YYYY-MM-DD format.' });
  }
  if (startDate > endDate) {
    return response.status(400).json({ message: 'The start date must be on or before the end date.' });
  }
  const dayCount = Math.round(
    (new Date(`${endDate}T00:00:00.000Z`) - new Date(`${startDate}T00:00:00.000Z`)) / DAY_IN_MILLISECONDS
  ) + 1;
  if (dayCount > MAX_TREND_DAYS) {
    return response.status(400).json({ message: 'Choose a date range of 10 years or less.' });
  }

  const transactions = await Transaction.find({
    userId: request.userId,
    type: 'expense',
    date: { $gte: startDate, $lte: endDate }
  }).select('type amount date').lean();
  return response.json(buildExpenseTrend(transactions, startDate, endDate, granularity));
}

module.exports = { buildExpenseTrend, calculateSeries, getAnalytics, getExpenseTrends, lastMonths };
