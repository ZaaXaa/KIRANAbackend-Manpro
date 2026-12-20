require('dotenv').config();
const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Test koneksi database
    await sequelize.authenticate();
    console.log('✅ Koneksi database MySQL berhasil');

    // Sinkronisasi model (hanya di development, production pakai migration)
    if (process.env.NODE_ENV === 'development') {
      // await sequelize.sync({ alter: true }); // Uncomment kalau mau auto-sync
      console.log('🔄 Model database siap');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server KIRANA berjalan di http://localhost:${PORT}`);
      console.log(`📚 API Docs: http://localhost:${PORT}/api/v1`);
    });
  } catch (error) {
    console.error('❌ Gagal menjalankan server:', error);
    process.exit(1);
  }
}

startServer();