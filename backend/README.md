# Backend GH Monitor (Smart Greenhouse)

## Cara Menjalankan di Laptop Lokal
1. Import file `database.sql` ke MySQL (phpMyAdmin / DBeaver).
2. Buat file `.env` di folder utama dan sesuaikan password MySQL lokalmu:
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=
   DB_NAME=gh_monitor
3. Jalankan `npm install` di terminal.
4. Jalankan server dengan `npm start`.
5. (Opsional) Buka terminal kedua dan jalankan `npm run simulate` untuk data dummy real-time setiap 5 detik.

## Daftar API untuk Frontend (Base URL: http://localhost:5000)
- `GET /api/sensors/latest` -> Data kartu ringkasan kondisi & live update
- `GET /api/sensors/chart?range=1d` -> Data grafik lingkungan (ganti range: `1d`, `7d`, `30d`)
- `GET /api/sensors/history?limit=10` -> Data tabel sensor terbaru
- `GET /api/system/status` -> Status kotak "Sistem Online" di pojok kiri bawah
- `GET /api/sensors/export` -> Download file CSV
- `GET /api/settings` -> Ambil batas minimal & maksimal sensor
- `PUT /api/settings/:key` -> Update batas sensor (body JSON: `{ "min_optimal": 22, "max_optimal": 30 }`)
- `POST /api/auth/login` -> Login admin (body JSON: `{ "email": "admin@ghmonitor.local", "password": "admin123" }`)
- `GET /api/notifications` -> Daftar peringatan untuk ikon lonceng
- `GET /api/webcam` -> Status kamera live webcam