// src/app.js
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware dasar
app.use(cors());
app.use(express.json()); // Untuk membaca body request JSON

// Health check endpoint (untuk tes apakah server jalan)
app.get('/api/v1/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server KIRANA berjalan dengan baik!',
    timestamp: new Date().toISOString() 
  });
});

module.exports = app;