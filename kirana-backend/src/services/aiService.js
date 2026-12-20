const { event: Event, sequelize } = require('../models');
const { Op } = require('sequelize');

const smartSearch = async (query) => {
  if (!query || query.trim() === '') return [];
  const keywords = query.toLowerCase().split(/\s+/).filter(Boolean);
  const conditions = keywords.map((kw) => ({
    [Op.or]: [
      { title: { [Op.like]: `%${kw}%` } },
      { description: { [Op.like]: `%${kw}%` } },
      { location: { [Op.like]: `%${kw}%` } },
      { category: { [Op.like]: `%${kw}%` } },
    ],
  }));
  return Event.findAll({ where: { [Op.and]: conditions }, order: [['start_date', 'ASC']] });
};

const getRecommendations = async (preferredCategories = [], limit = 10) => {
  const now = new Date();
  const where = { start_date: { [Op.gte]: now } };
  if (preferredCategories.length > 0) {
    where.category = { [Op.in]: preferredCategories };
  }
  return Event.findAll({ where, order: [['start_date', 'ASC']], limit });
};

const getEventGrouping = async () => {
  return Event.findAll({
    attributes: ['category', [sequelize.fn('COUNT', sequelize.col('id')), 'total']],
    group: ['category'],
    raw: true,
  });
};

module.exports = { smartSearch, getRecommendations, getEventGrouping };