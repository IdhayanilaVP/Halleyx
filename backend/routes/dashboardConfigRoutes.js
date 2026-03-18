const express = require('express');
const router = express.Router();
const { getDashboardConfig, saveDashboardConfig } = require('../controllers/dashboardConfigController');

router.get('/', getDashboardConfig);
router.post('/', saveDashboardConfig);

module.exports = router;
