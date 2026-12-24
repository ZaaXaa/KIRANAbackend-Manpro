const { booking: Booking, ticket: Ticket, event: Event, sequelize } = require('../models');
const QRCode = require('qrcode');

const createBooking = async (userId, eventId, quantity) => {
  const t = await sequelize.transaction();
  try {
    const ev = await Event.findByPk(eventId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!ev) throw new Error('Event tidak ditemukan');

    const booked = await Booking.sum('quantity', {
      where: { event_id: eventId, status: 'paid' },
      transaction: t,
    });
    const available = ev.quota - (booked || 0);
    if (available < quantity) throw new Error(`Kuota tidak cukup. Tersisa: ${available}`);

    const totalPrice = ev.price * quantity;
    const newBooking = await Booking.create(
      { user_id: userId, event_id: eventId, quantity, total_price: totalPrice, status: 'paid' },
      { transaction: t }
    );

    const tickets = [];
    for (let i = 0; i < quantity; i++) {
      const tkt = await Ticket.create({ booking_id: newBooking.id }, { transaction: t });
      const qrDataUrl = await QRCode.toDataURL(tkt.qr_token);
      tickets.push({ ...tkt.toJSON(), qr_data_url: qrDataUrl });
    }

    await t.commit();
    return { booking: newBooking, tickets };
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

const checkIn = async (qrToken) => {
  const tkt = await Ticket.findOne({
    where: { qr_token: qrToken },
    include: [{ model: Booking, as: 'booking', include: [{ model: Event, as: 'event' }] }],
  });
  if (!tkt) throw new Error('Tiket tidak valid');
  if (tkt.is_used) throw new Error('Tiket sudah digunakan');

  const now = new Date();
  const ev = tkt.booking.event;
  const start = new Date(ev.start_date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(ev.end_date);
  end.setHours(23, 59, 59, 999);
  if (now < start || now > end) {
    throw new Error('Check-in hanya dapat dilakukan pada waktu event berlangsung');
  }

  tkt.is_used = true;
  tkt.checked_in_at = now;
  await tkt.save();

  return { ticket_id: tkt.id, event_title: ev.title, checked_in_at: tkt.checked_in_at };
};

const getUserBookings = async (userId) => {
  const bookings = await Booking.findAll({
    where: { user_id: userId },
    include: [
      { model: Event, as: 'event' },
      { model: Ticket, as: 'tickets' },
    ],
    order: [['createdAt', 'DESC']],
  });
  return Promise.all(
    bookings.map(async (b) => {
      const json = b.toJSON();
      json.tickets = await Promise.all(
        (json.tickets || []).map(async (tkt) => ({
          ...tkt,
          qr_data_url: await QRCode.toDataURL(tkt.qr_token, { width: 220, margin: 1 }),
        }))
      );
      return json;
    })
  );
};

module.exports = { createBooking, checkIn, getUserBookings };