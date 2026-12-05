import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import { Parser } from 'json2csv';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Konfigurasi Koneksi MySQL mengambil dari file .env
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'gh_monitor',
  waitForConnections: true,
  connectionLimit: 10,
});

const calcDiff = (current, previous) => {
  const curr = Number(current);
  const prev = Number(previous);
  if (!prev || prev === 0) return '+0.0%';
  const diff = ((curr - prev) / prev) * 100;
  return `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%`;
};

const getStatusLabel = (val, min, max) => {
  const num = Number(val);
  if (num < min) return 'RENDAH';
  if (num > max) return 'TINGGI';
  return 'OPTIMAL';
};

// 1. POST: Simpan data dari simulator / ESP32 ke MySQL
app.post('/api/sensors', async (req, res) => {
  try {
    const { suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki } = req.body;
    const [result] = await db.execute(
      `INSERT INTO sensor_logs (suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki]
    );
    res.status(201).json({ message: 'Tersimpan ke MySQL', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. GET: Data terbaru untuk kartu Ringkasan Kondisi
app.get('/api/sensors/latest', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM sensor_logs ORDER BY created_at DESC LIMIT 2');
    const [settings] = await db.query('SELECT * FROM sensor_settings');

    if (rows.length === 0) return res.status(404).json({ message: 'Belum ada data' });

    const latest = rows[0];
    const prev = rows[1] || latest;
    const rules = Object.fromEntries(settings.map((s) => [s.parameter_key, s]));

    const buildCard = (key, value, unit) => ({
      value: Number(value),
      unit,
      change: calcDiff(value, prev[key]),
      status: rules[key] ? getStatusLabel(value, rules[key].min_optimal, rules[key].max_optimal) : 'OPTIMAL',
    });

    res.json({
      last_update: new Date(latest.created_at).toTimeString().split(' ')[0],
      cards: {
        suhu_dht1: buildCard('suhu_dht1', latest.suhu_dht1, '°C'),
        rh_dht1: buildCard('rh_dht1', latest.rh_dht1, '%'),
        suhu_dht2: buildCard('suhu_dht2', latest.suhu_dht2, '°C'),
        rh_dht2: buildCard('rh_dht2', latest.rh_dht2, '%'),
        ph_air: buildCard('ph', latest.ph, 'pH'),
        kekeruhan: buildCard('kekeruhan', latest.kekeruhan, 'NTU'),
        tds: buildCard('tds', latest.tds, 'ppm'),
        level_tangki: buildCard('level_tangki', latest.level_tangki, '%'),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. GET: Data Grafik Statistik Lingkungan (1d, 7d, 30d)
app.get('/api/sensors/chart', async (req, res) => {
  try {
    const range = req.query.range || '1d';

    if (range === '1d') {
      const [rows] = await db.query(`
        SELECT DATE_FORMAT(created_at, '%H:%i') AS label, suhu_dht1 AS suhu, rh_dht1 AS kelembapan
        FROM sensor_logs
        WHERE created_at >= NOW() - INTERVAL 1 DAY
        ORDER BY created_at ASC
      `);
      return res.json({ range, data: rows });
    }

    const days = range === '7d' ? 7 : 30;
    const [rows] = await db.query(
      `SELECT DATE_FORMAT(created_at, '%d %b') AS label,
              ROUND(AVG(suhu_dht1), 1) AS suhu,
              ROUND(AVG(rh_dht1), 0) AS kelembapan
       FROM sensor_logs
       WHERE created_at >= NOW() - INTERVAL ? DAY
       GROUP BY DATE(created_at), label
       ORDER BY MIN(created_at) ASC`,
      [days]
    );
    res.json({ range, data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. GET: Tabel Data Sensor Terbaru
app.get('/api/sensors/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const [rows] = await db.query(
      `SELECT id, DATE_FORMAT(created_at, '%H:%i:%s') AS waktu,
              suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki
       FROM sensor_logs
       ORDER BY created_at DESC
       LIMIT ?`,
      [limit]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. GET: Status Sistem Online
app.get('/api/system/status', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT created_at FROM sensor_logs ORDER BY created_at DESC LIMIT 1');
    if (rows.length === 0) return res.json({ online: false, title: 'Sistem Offline' });

    const lastTime = new Date(rows[0].created_at);
    const diffMinutes = (Date.now() - lastTime.getTime()) / 60000;
    const isOnline = diffMinutes <= 30;

    res.json({
      online: isOnline,
      title: isOnline ? 'Sistem Online' : 'Sistem Offline',
      message: isOnline ? 'Semua sensor berfungsi dengan baik.' : 'Tidak ada data masuk > 30 menit.',
      last_sync: lastTime.toTimeString().split(' ')[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. GET: Export CSV dari Database
app.get('/api/sensors/export', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') AS waktu,
              suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki
       FROM sensor_logs ORDER BY created_at DESC`
    );
    const parser = new Parser();
    const csv = parser.parse(rows);

    res.header('Content-Type', 'text/csv');
    res.attachment('gh-monitor-data.csv');
    return res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. GET & PUT: Halaman Pengaturan (Batas Optimal Sensor)
app.get('/api/settings', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM sensor_settings');
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings/:key', async (req, res) => {
  try {
    const { min_optimal, max_optimal } = req.body;
    await db.execute(
      'UPDATE sensor_settings SET min_optimal = ?, max_optimal = ? WHERE parameter_key = ?',
      [min_optimal, max_optimal, req.params.key]
    );
    res.json({ message: 'Pengaturan berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. POST: Login Admin
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query(
      'SELECT id, name, email, role FROM users WHERE email = ? AND password = ?',
      [email, password]
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }
    res.json({ message: 'Login berhasil', user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9. GET: Notifikasi Lonceng (Cek sensor yang di luar batas optimal)
app.get('/api/notifications', async (req, res) => {
  try {
    const [logs] = await db.query('SELECT * FROM sensor_logs ORDER BY created_at DESC LIMIT 1');
    const [settings] = await db.query('SELECT * FROM sensor_settings');
    if (logs.length === 0) return res.json({ count: 0, alerts: [] });

    const latest = logs[0];
    const alerts = [];

    settings.forEach((s) => {
      const val = Number(latest[s.parameter_key]);
      if (val < Number(s.min_optimal)) {
        alerts.push({ parameter: s.label, status: 'RENDAH', message: `${s.label} terlalu rendah (${val} ${s.satuan})` });
      } else if (val > Number(s.max_optimal)) {
        alerts.push({ parameter: s.label, status: 'TINGGI', message: `${s.label} terlalu tinggi (${val} ${s.satuan})` });
      }
    });

    res.json({ count: alerts.length, alerts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 10. GET: Status Live Webcam
app.get('/api/webcam', (req, res) => {
  res.json({
    camera_name: 'Kamera 01',
    is_connected: false,
    stream_url: null,
    resolution: '1920 x 1080',
    fps: 0,
    message: 'Webcam belum terhubung',
  });
});

// Halaman Utama Cek Status API
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'API Backend GH Monitor berjalan normal!',
    endpoints: [
      '/api/sensors/latest',
      '/api/sensors/chart?range=1d',
      '/api/sensors/history',
      '/api/system/status',
      '/api/sensors/export',
      '/api/settings',
      '/api/auth/login',
      '/api/notifications',
      '/api/webcam',
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Server GH Monitor + MySQL berjalan di http://localhost:${PORT}`);
});