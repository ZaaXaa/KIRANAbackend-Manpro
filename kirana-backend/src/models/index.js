const sequelize = require('../config/database');
const User = require('./User');
const Event = require('./Event');
const Booking = require('./Booking');
const Ticket = require('./Ticket');

// Relasi Antar Tabel
// 1 User bisa punya banyak Booking
User.hasMany(Booking, { foreignKey: 'user_id', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// 1 Event bisa punya banyak Booking
Event.hasMany(Booking, { foreignKey: 'event_id', as: 'bookings' });
Booking.belongsTo(Event, { foreignKey: 'event_id', as: 'event' });

// 1 Booking bisa punya banyak Ticket (misal beli 2 tiket, ada 2 QR)
Booking.hasMany(Ticket, { foreignKey: 'booking_id', as: 'tickets' });
Ticket.belongsTo(Booking, { foreignKey: 'booking_id', as: 'booking' });

module.exports = {
  sequelize,
  User,
  Event,
  Booking,
  Ticket,
  user: User,
  event: Event,
  booking: Booking,
  ticket: Ticket,
};