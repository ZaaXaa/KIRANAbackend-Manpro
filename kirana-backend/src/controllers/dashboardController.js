const { Event, Booking, Ticket } = require('../models');
const { response } = require('../utils/response');

exports.getStats = async (req, res, next) => {
  try {
    const [events, totalBookings, checkedInToday] = await Promise.all([
      Event.findAll(),
      Booking.count(),
      Ticket.count({ where: { is_checked_in: true } }).catch(() => 0),
    ]);

    const totalEvents = events.length;
    const totalQuota = events.reduce((sum, ev) => sum + (Number(ev.quota) || 0), 0);
    const occupancyRate = totalQuota > 0 ? Math.min(100, Math.round((totalBookings / totalQuota) * 100)) : 0;

    return response(res, 200, true, 'Statistik dashboard berhasil diambil', {
      totalEvents,
      totalParticipants: totalBookings,
      occupancyRate,
      checkedInToday,
      clusters: [],
    });
  } catch (err) {
    next(err);
  }
};
