const { response } = require('../utils/response');

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return response(res, 401, false, 'Autentikasi diperlukan');
    }
    if (!roles.includes(req.user.role)) {
      return response(res, 403, false, 'Anda tidak memiliki akses');
    }
    next();
  };
};

module.exports = { authorize };
// Cara pakai: authorize('admin', 'penyelenggara')