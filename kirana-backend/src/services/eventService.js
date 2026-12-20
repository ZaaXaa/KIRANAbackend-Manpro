const { event: Event } = require('../models');
const { Op } = require('sequelize');

const getAll = async (filters = {}) => {
  const where = {};
  if (filters.category) where.category = filters.category;
  if (filters.location) where.location = { [Op.like]: `%${filters.location}%` };
  if (filters.search) {
    where[Op.or] = [
      { title: { [Op.like]: `%${filters.search}%` } },
      { description: { [Op.like]: `%${filters.search}%` } },
    ];
  }
  return Event.findAll({ where, order: [['start_date', 'ASC']] });
};

const getById = (id) => Event.findByPk(id);
const create = (data) => Event.create(data);
const update = (id, data) => Event.update(data, { where: { id } });
const remove = (id) => Event.destroy({ where: { id } });

module.exports = { getAll, getById, create, update, remove };