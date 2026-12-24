const { event: Event, booking: Booking, ticket: Ticket } = require('../models');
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
  const events = await Event.findAll({ where, order: [['start_date', 'ASC']] });
  return Promise.all(
    events.map(async (ev) => {
      const registered =
        (await Booking.sum('quantity', {
          where: { event_id: ev.id, status: 'paid' },
        })) || 0;
      const checkedIn = await Ticket.count({
        where: { is_used: true },
        include: [{ model: Booking, as: 'booking', where: { event_id: ev.id }, required: true }],
      }).catch(() => 0);
      return {
        ...ev.toJSON(),
        registered: Number(registered),
        checked_in: Number(checkedIn),
      };
    })
  );
};

const getById = async (id) => {
  const ev = await Event.findByPk(id);
  if (!ev) return null;
  const registered =
    (await Booking.sum('quantity', {
      where: { event_id: ev.id, status: 'paid' },
    })) || 0;
  const checkedIn = await Ticket.count({
    where: { is_used: true },
    include: [{ model: Booking, as: 'booking', where: { event_id: ev.id }, required: true }],
  }).catch(() => 0);
  return {
    ...ev.toJSON(),
    registered: Number(registered),
    checked_in: Number(checkedIn),
  };
};
const create = (data) => Event.create(data);
const update = (id, data) => Event.update(data, { where: { id } });
const remove = (id) => Event.destroy({ where: { id } });

module.exports = { getAll, getById, create, update, remove };