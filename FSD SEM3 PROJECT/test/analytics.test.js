const test = require('node:test');
const assert = require('node:assert/strict');
const { buildExpenseTrend } = require('../src/controllers/analyticsController');

test('daily expense trends include zero-expense dates and ignore income/out-of-range records', () => {
  const result = buildExpenseTrend([
    { type: 'expense', date: '2026-12-14', amount: 125.25 },
    { type: 'income', date: '2026-12-15', amount: 500 },
    { type: 'expense', date: '2026-12-17', amount: 50 },
    { type: 'expense', date: '2026-12-21', amount: 900 }
  ], '2026-12-14', '2026-12-20', 'daily');

  assert.equal(result.totalExpenses, 175.25);
  assert.equal(result.averageDailyExpense, 25.04);
  assert.deepEqual(result.series.map((item) => item.date), [
    '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20'
  ]);
  assert.deepEqual(result.series.map((item) => item.amount), [125.25, 0, 0, 50, 0, 0, 0]);
  assert.deepEqual(result.highestSpendingDay, { date: '2026-12-14', amount: 125.25 });
});

test('weekly expense trends group calendar weeks and include weeks with no expenses', () => {
  const result = buildExpenseTrend([
    { type: 'expense', date: '2026-12-15', amount: 30 },
    { type: 'expense', date: '2026-12-26', amount: 70 }
  ], '2026-12-14', '2027-01-03', 'weekly');

  assert.equal(result.totalExpenses, 100);
  assert.deepEqual(result.series, [
    { startDate: '2026-12-14', endDate: '2026-12-20', amount: 30 },
    { startDate: '2026-12-21', endDate: '2026-12-27', amount: 70 },
    { startDate: '2026-12-28', endDate: '2027-01-03', amount: 0 }
  ]);
  assert.deepEqual(result.highestSpendingDay, { date: '2026-12-26', amount: 70 });
});

test('empty expense trends return zero summaries and a null highest spending day', () => {
  const result = buildExpenseTrend([], '2026-12-14', '2026-12-20', 'daily');

  assert.equal(result.totalExpenses, 0);
  assert.equal(result.averageDailyExpense, 0);
  assert.equal(result.highestSpendingDay, null);
  assert.equal(result.series.length, 7);
});
