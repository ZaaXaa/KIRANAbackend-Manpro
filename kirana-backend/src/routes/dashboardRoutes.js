const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/stats', authenticate, authorize('penyelenggara', 'admin'), dashboardController.getStats);

module.exports = router;