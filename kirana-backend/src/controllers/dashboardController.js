const { Event, Booking, Ticket } = require('../models');
const { response } = require('../utils/response');

exports.getStats = async (req, res, next) => {
  try {
    const [events, totalParticipants, checkedInToday] = await Promise.all([
      Event.findAll(),
      Booking.sum('quantity').then((n) => Number(n) || 0),
      Ticket.count({ where: { is_used: true } }).catch(() => 0),
    ]);

    const totalEvents = events.length;
    const totalQuota = events.reduce((sum, ev) => sum + (Number(ev.quota) || 0), 0);
    const occupancyRate = totalQuota > 0 ? Math.min(100, Math.round((totalParticipants / totalQuota) * 100)) : 0;

    return response(res, 200, true, 'Statistik dashboard berhasil diambil', {
      totalEvents,
      totalParticipants,
      occupancyRate,
      checkedInToday,
      clusters: [],
    });
  } catch (err) {
    next(err);
  }
};
