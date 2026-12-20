const response = (res, statusCode, success, message, data = null, meta = null) => {
  const body = {
    success,
    message,
  };
  if (data !== null) body.data = data;
  if (meta !== null) body.meta = meta;
  return res.status(statusCode).json(body);
};

module.exports = { response };