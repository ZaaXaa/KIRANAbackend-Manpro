const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { v4: uuidv4 } = require('uuid');

const Ticket = sequelize.define('Ticket', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  booking_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
    // Relasi: Ticket ini milik Booking yang mana
  },
  qr_token: { 
    type: DataTypes.STRING, 
    unique: true, 
    // Generate UUID acak yang unik untuk setiap lembar tiket (akan dijadikan QR Code)
    defaultValue: () => uuidv4() 
  },
  is_used: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: false 
    // False = Belum di check-in, True = Sudah di scan di lokasi
  },
  checked_in_at: { 
    type: DataTypes.DATE, 
    allowNull: true 
    // Mencatat waktu tepatnya saat QR code berhasil di-scan
  }
}, {
  tableName: 'tickets',
  timestamps: true, // Otomatis membuat created_at dan updated_at
});

module.exports = Ticket;