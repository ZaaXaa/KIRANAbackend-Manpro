const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { user: User } = require('../models');

const register = async (data) => {
  const existing = await User.findOne({ where: { email: data.email } });
  if (existing) throw new Error('Email sudah terdaftar');

  const password_hash = await bcrypt.hash(data.password, 10);
  const newUser = await User.create({ ...data, password_hash });

  const { password_hash: _, ...userWithoutPassword } = newUser.toJSON();
  return userWithoutPassword;
};

const login = async (email, password) => {
  const u = await User.findOne({ where: { email } });
  if (!u) throw new Error('Email atau password salah');

  const isValid = await bcrypt.compare(password, u.password_hash);
  if (!isValid) throw new Error('Email atau password salah');

  const token = jwt.sign({ id: u.id, role: u.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  return {
    token,
    user: { id: u.id, name: u.name, email: u.email, role: u.role },
  };
};

const getProfile = (userId) =>
  User.findByPk(userId, { attributes: { exclude: ['password_hash'] } });

module.exports = { register, login, getProfile };