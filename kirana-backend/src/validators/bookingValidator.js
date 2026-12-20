const Joi = require('joi');

const createBookingSchema = Joi.object({
  event_id: Joi.number().integer().required(),
  quantity: Joi.number().integer().min(1).max(10).required(),
});

const checkInSchema = Joi.object({
  qr_token: Joi.string().required(),
});

module.exports = { createBookingSchema, checkInSchema };