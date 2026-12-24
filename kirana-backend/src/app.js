// src/app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// Middleware dasar
app.use(helmet());
app.use(cors());
app.use(express.json()); // Untuk membaca body request JSON
app.use(morgan('dev'));

// Health check endpoint (untuk tes apakah server jalan)
app.get('/api/v1/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server KIRANA berjalan dengan baik!',
    timestamp: new Date().toISOString() 
  });
});

// Mount seluruh route API v1
app.use('/api/v1', routes);

// Global error handler
app.use(errorHandler);

module.exports = app;