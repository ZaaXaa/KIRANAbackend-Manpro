const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().allow('', null).optional(),
  role: Joi.string().valid('peserta', 'penyelenggara').default('peserta'),
  consent_pdp: Joi.boolean().valid(true).required().messages({
    'any.only': 'Anda harus menyetujui kebijakan privasi (UU PDP)',
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };