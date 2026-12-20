const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/events', require('./eventRoutes'));
router.use('/bookings', require('./bookingRoutes'));
router.use('/dashboard', require('./dashboardRoutes'));

module.exports = router;