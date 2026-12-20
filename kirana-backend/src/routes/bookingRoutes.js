const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const { validateRequest } = require('../middlewares/validateRequest');
const { createBookingSchema, checkInSchema } = require('../validators/bookingValidator');

router.post('/', authenticate, validateRequest(createBookingSchema), bookingController.create);
router.get('/my', authenticate, bookingController.myBookings);
router.post('/check-in', authenticate, authorize('penyelenggara', 'admin'), validateRequest(checkInSchema), bookingController.checkIn);

module.exports = router;