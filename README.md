# GH Monitor — React Frontend

Frontend prototype for the greenhouse IoT dashboard based on the supplied `FRONTEND IOT.pdf` reference.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Stack
- React + Vite
- ApexCharts (`apexcharts`, `react-apexcharts`)
- Lucide React
- Plain CSS

## Notes
- Sidebar is fixed to the left on desktop; only the right content area scrolls.
- On mobile, the sidebar becomes an off-canvas navigation drawer.
- The charts and sensor values currently use sample/mock data. They are not connected to an IoT API or database yet.
- Webcam connection is a UI interaction placeholder. A real stream requires a compatible camera stream endpoint and browser-supported format.


## Revisi UI
- Sidebar desktop dapat collapse menjadi rail ikon dan dibuka kembali.
- CSS tetap dipisahkan di `src/styles.css`.
- Rentang statistik Hari Ini, 7 Hari, dan 30 Hari mengubah jumlah titik grafik serta ringkasan data contoh.
- Tanggal, hari, sapaan, dan jam navbar mengikuti waktu lokal perangkat.
- Tombol notifikasi memiliki border dan ikon dropdown akun dihilangkan.

Catatan: data statistik masih simulasi, belum mengambil histori dari API.


## Struktur folder modular
```text
src/
├── components/
│   ├── Header.jsx
│   ├── InfoRow.jsx
│   ├── PageHeading.jsx
│   ├── SensorCard.jsx
│   └── SensorTable.jsx
├── data/
│   └── sensors.js
├── pages/
│   ├── Overview.jsx
│   ├── Statistik.jsx
│   ├── Webcam.jsx
│   └── Pengaturan.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

Setiap halaman utama memiliki file sendiri di `src/pages/`. Komponen yang digunakan berulang ditempatkan di `src/components/`, sedangkan data sensor dan konfigurasi grafik berada di `src/data/`. CSS tetap terpusat di `src/styles.css`.
