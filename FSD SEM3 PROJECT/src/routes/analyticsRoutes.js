const express = require('express');
const authenticate = require('../middleware/authenticate');
const { getAnalytics, getExpenseTrends } = require('../controllers/analyticsController');

const router = express.Router();
router.use(authenticate);
router.get('/expense-trends', getExpenseTrends);
router.get('/', getAnalytics);

module.exports = router;
