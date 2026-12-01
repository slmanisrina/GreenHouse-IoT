const API_URL = 'http://localhost:5000/api/sensors';

let current = {
  suhu_dht1: 28.6,
  rh_dht1: 72,
  suhu_dht2: 27.9,
  rh_dht2: 74,
  ph: 6.8,
  kekeruhan: 4.2,
  tds: 842,
  level_tangki: 68,
};

const fluctuate = (val, delta, min, max, decimals = 1) => {
  const change = (Math.random() * 2 - 1) * delta;
  const next = Math.min(max, Math.max(min, val + change));
  return Number(next.toFixed(decimals));
};

console.log('Memulai simulasi sensor Greenhouse setiap 5 detik...');

setInterval(async () => {
  current = {
    suhu_dht1: fluctuate(current.suhu_dht1, 0.3, 24.0, 33.0, 1),
    rh_dht1: fluctuate(current.rh_dht1, 1.5, 60, 85, 0),
    suhu_dht2: fluctuate(current.suhu_dht2, 0.3, 24.0, 33.0, 1),
    rh_dht2: fluctuate(current.rh_dht2, 1.5, 60, 85, 0),
    ph: fluctuate(current.ph, 0.1, 5.8, 7.5, 1),
    kekeruhan: fluctuate(current.kekeruhan, 0.2, 2.0, 7.0, 1),
    tds: fluctuate(current.tds, 8, 700, 1000, 0),
    level_tangki: fluctuate(current.level_tangki, 1, 20, 100, 0),
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(current),
    });

    if (response.ok) {
      console.log('Terkirim:', current);
    }
  } catch (error) {
    console.error('Gagal kirim ke server (pastikan server.js sudah jalan)');
  }
}, 5000);