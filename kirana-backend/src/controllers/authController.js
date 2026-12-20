const authService = require('../services/authService');
const { response } = require('../utils/response');

exports.register = async (req, res, next) => {
  try {
    const data = await authService.register(req.body);
    return response(res, 201, true, 'Registrasi berhasil', data);
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await authService.login(email, password);
    return response(res, 200, true, 'Login berhasil', data);
  } catch (err) { next(err); }
};

exports.getProfile = async (req, res, next) => {
  try {
    const data = await authService.getProfile(req.user.id);
    return response(res, 200, true, 'Profil berhasil dimuat', data);
  } catch (err) { next(err); }
};