# KIRANA — Katalog Informasi Ragam Acara Nusantara

Platform pengelolaan event pariwisata Kabupaten ABC berbasis Sistem Cerdas sederhana (smart search, rekomendasi event, dan pengelompokan data peserta).

## Struktur Repository

```text
.
├── kirana-backend/     # Backend API (Node.js, Express, Sequelize, MySQL)
└── kirana-frontend/    # Frontend Website (React, Vite, Tailwind CSS)
```

## Prasyarat

- **Node.js** v18+ (disarankan v20+ / v22+)
- **MySQL** (misalnya via XAMPP / Laragon / MySQL Server)
- **npm** (bawaan Node.js)

---

## 1. Menjalankan Backend (`kirana-backend`)

1. Masuk ke folder backend dan install dependency:
   ```bash
   cd kirana-backend
   npm install
   ```
2. Buat file `.env` di dalam `kirana-backend/` (sesuaikan dengan konfigurasi MySQL lokal):
   ```env
   NODE_ENV=development
   PORT=3000
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=kirana_db
   DB_USER=root
   DB_PASS=
   JWT_SECRET=ganti_dengan_secret_yang_aman
   JWT_EXPIRES_IN=1d
   ```
3. Pastikan database `kirana_db` sudah dibuat di MySQL (bisa lewat phpMyAdmin).
   - Jika tabel belum ada, jalankan migrasi (`npm run db:migrate`) atau aktifkan sementara `await sequelize.sync({ alter: true });` di `kirana-backend/server.js`.
4. Jalankan server backend:
   ```bash
   npm run dev
   ```
   Backend berjalan di **`http://localhost:3000`**. Cek status server di **`http://localhost:3000/api/v1/health`**.

---

## 2. Menjalankan Frontend (`kirana-frontend`)

1. Buka terminal baru, masuk ke folder frontend dan install dependency:
   ```bash
   cd kirana-frontend
   npm install
   ```
2. *(Opsional)* Salin `.env.example` menjadi `.env` jika URL/port backend berbeda:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```
3. Jalankan dev server frontend:
   ```bash
   npm run dev
   ```
   Buka **`http://localhost:5173`** di browser.

Untuk build produksi:
```bash
npm run build
```

---

## 3. Membuat Akun Admin / Penyelenggara

Endpoint `/auth/register` secara default hanya mengizinkan role `peserta` atau `penyelenggara`. Untuk membuat akun **admin**:

1. Daftar akun baru melalui halaman **`/register`** di website.
2. Buka phpMyAdmin (atau MySQL client) lalu jalankan:
   ```sql
   UPDATE users
   SET role = 'admin'
   WHERE email = 'admin@kirana.id';
   ```
3. Logout lalu login kembali di **`/login`**, kemudian akses **`/dashboard`**.

---

## 4. Ringkasan Endpoint API (`/api/v1`)

| Grup | Method | Endpoint | Keterangan |
|---|---|---|---|
| **Health** | `GET` | `/health` | Cek status server |
| **Auth** | `POST` | `/auth/register` | Registrasi (`consent_pdp: true` wajib) |
| | `POST` | `/auth/login` | Login & mendapatkan token JWT |
| | `GET` | `/auth/me` | Profil pengguna aktif |
| **Events** | `GET` | `/events` | Daftar & filter event (`category`, `location`) |
| | `GET` | `/events/search?q=...` | Smart search event |
| | `GET` | `/events/recommendations` | Rekomendasi event berbasis minat |
| | `GET` | `/events/:id` | Detail event |
| | `POST` | `/events` | Tambah event (`penyelenggara` / `admin`) |
| | `PUT` | `/events/:id` | Edit event (`penyelenggara` / `admin`) |
| | `DELETE` | `/events/:id` | Hapus event (`admin`) |
| **Bookings** | `POST` | `/bookings` | Pemesanan tiket digital |
| | `GET` | `/bookings/my` | Daftar tiket milik pengguna |
| | `POST` | `/bookings/check-in` | Validasi QR Code (`penyelenggara` / `admin`) |
| **Dashboard** | `GET` | `/dashboard/stats` | Statistik dashboard (`penyelenggara` / `admin`) |

---

## 5. Catatan Perubahan & Perbaikan Backend untuk Integrasi

Berikut perubahan yang dilakukan pada `kirana-backend` agar terintegrasi penuh dengan `kirana-frontend`:

- **`src/app.js`**: memasang seluruh route dari `src/routes/index.js` ke `/api/v1` serta middleware `helmet`, `morgan`, dan global `errorHandler`.
- **`src/models/index.js`**: mengekspor instance `sequelize` agar transaksi pemesanan tiket di `bookingService.js` berjalan tanpa error.
- **`src/services/bookingService.js`**:
  - Memperbaiki pengecekan rentang tanggal check-in (`00:00:00` pada `start_date` hingga `23:59:59` pada `end_date`) agar check-in valid di hari berlangsungnya event.
  - Menyertakan `qr_data_url` (gambar PNG QR Code asli dari `qrcode`) pada `getUserBookings()` sehingga tiket di halaman `/my-bookings` dapat di-scan kamera.
- **`src/services/eventService.js`**: menyertakan field realtime `registered` (total tiket terjual) dan `checked_in` (total tiket sudah check-in) pada `getAll()` dan `getById()`.
- **`src/controllers/dashboardController.js`**: memperbaiki query jumlah check-in dari `is_checked_in: true` menjadi `is_used: true` sesuai kolom tabel `tickets`, dan menghitung `totalParticipants` dari `Booking.sum('quantity')`.
