const eventService = require('../services/eventService');
const aiService = require('../services/aiService');
const { response } = require('../utils/response');

exports.getAll = async (req, res, next) => {
  try {
    const data = await eventService.getAll(req.query);
    return response(res, 200, true, 'Daftar event', data);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const data = await eventService.getById(req.params.id);
    if (!data) return response(res, 404, false, 'Event tidak ditemukan');
    return response(res, 200, true, 'Detail event', data);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const data = await eventService.create(req.body);
    return response(res, 201, true, 'Event berhasil dibuat', data);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    await eventService.update(req.params.id, req.body);
    return response(res, 200, true, 'Event berhasil diperbarui');
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await eventService.remove(req.params.id);
    return response(res, 200, true, 'Event berhasil dihapus');
  } catch (err) { next(err); }
};

exports.search = async (req, res, next) => {
  try {
    const data = await aiService.smartSearch(req.query.q);
    return response(res, 200, true, 'Hasil pencarian cerdas', data);
  } catch (err) { next(err); }
};

exports.recommend = async (req, res, next) => {
  try {
    const categories = req.query.categories ? req.query.categories.split(',').map((c) => c.trim()) : [];
    const limit = parseInt(req.query.limit) || 10;
    const data = await aiService.getRecommendations(categories, limit);
    return response(res, 200, true, 'Rekomendasi event', data);
  } catch (err) { next(err); }
};