const { response } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Koneksi database gagal -> 500
  if (err.name === 'SequelizeConnectionError' || err.name === 'SequelizeHostNotFoundError') {
    return response(res, 500, false, 'Gagal terhubung ke database');
  }

  // Validasi / unique constraint dari Sequelize -> 400
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return response(res, 400, false, err.message);
  }

  // Token JWT invalid / expired -> 401
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return response(res, 401, false, 'Token tidak valid atau kedaluwarsa');
  }

  // Error bisnis yang di-throw manual dari service -> 400
  if (err.name === 'Error') {
    return response(res, 400, false, err.message);
  }

  // Error tak terduga (TypeError, ReferenceError, dll) -> 500
  return response(res, 500, false, 'Terjadi kesalahan pada server');
};

module.exports = { errorHandler };