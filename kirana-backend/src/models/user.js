const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: true },
  role: { 
    type: DataTypes.ENUM('peserta', 'penyelenggara', 'admin'), 
    defaultValue: 'peserta' 
  },
  consent_pdp: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: false, // Kepatuhan UU PDP
  }
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = User;