const Joi = require('joi');

const createEventSchema = Joi.object({
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().allow('', null).optional(),
  location: Joi.string().required(),
  start_date: Joi.date().iso().required(),
  end_date: Joi.date().iso().min(Joi.ref('start_date')).required(),
  price: Joi.number().min(0).default(0),
  quota: Joi.number().integer().min(1).required(),
  image_url: Joi.string().uri().allow('', null).optional(),
  category: Joi.string().allow('', null).optional(),
});

module.exports = { createEventSchema };