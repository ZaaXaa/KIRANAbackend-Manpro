const { response } = require('../utils/response');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const message = error.details.map((d) => d.message).join(', ');
      return response(res, 400, false, message);
    }
    next();
  };
};

module.exports = { validateRequest };