const bookingService = require('../services/bookingService');
const { response } = require('../utils/response');

exports.create = async (req, res, next) => {
  try {
    const { event_id, quantity } = req.body;
    const data = await bookingService.createBooking(req.user.id, event_id, quantity);
    return response(res, 201, true, 'Booking berhasil dibuat', data);
  } catch (err) { next(err); }
};

exports.myBookings = async (req, res, next) => {
  try {
    const data = await bookingService.getUserBookings(req.user.id);
    return response(res, 200, true, 'Daftar booking saya', data);
  } catch (err) { next(err); }
};

exports.checkIn = async (req, res, next) => {
  try {
    const data = await bookingService.checkIn(req.body.qr_token);
    return response(res, 200, true, 'Check-in berhasil', data);
  } catch (err) { next(err); }
};