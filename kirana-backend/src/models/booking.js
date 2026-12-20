const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { v4: uuidv4 } = require('uuid');

const Booking = sequelize.define('Booking', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  event_id: { type: DataTypes.INTEGER, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  total_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  status: { 
    type: DataTypes.ENUM('pending', 'paid', 'cancelled'), 
    defaultValue: 'pending' 
  },
  booking_code: { 
    type: DataTypes.STRING, 
    unique: true, 
    defaultValue: () => `BK-${uuidv4().substring(0, 8).toUpperCase()}` 
  }
}, {
  tableName: 'bookings',
  timestamps: true,
});

module.exports = Booking;