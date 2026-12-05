import React, { useState, useEffect } from "react";
import { Save } from "lucide-react";
import PageHeading from "../components/PageHeading";

function Pengaturan() {
  const [alerts, setAlerts] = useState([true, true, false]);
  const [interval, setInterval] = useState("Setiap 30 menit");
  const [greenhouse, setGreenhouse] = useState("Greenhouse Utama");
  const [location, setLocation] = useState("Kebun Hidroponik A");
  const [timezone, setTimezone] = useState("WIB (UTC+7)");
  const [limits, setLimits] = useState([
    { name: "Suhu DHT22 1", unit: "°C", min: "24.8", max: "30.1" },
    { name: "Kelembapan DHT22 1", unit: "%", min: "68", max: "78" },
    { name: "Suhu DHT22 2", unit: "°C", min: "24.3", max: "29.7" },
    { name: "Kelembapan DHT22 2", unit: "%", min: "69", max: "80" },
    { name: "pH Air", unit: "pH", min: "6.5", max: "7.1" },
    { name: "Kekeruhan", unit: "NTU", min: "3.8", max: "4.7" },
    { name: "Nutrisi Air", unit: "ppm", min: "788", max: "854" },
    { name: "Level Tangki", unit: "%", min: "68", max: "84" },
  ]);
  const [saved, setSaved] = useState(false);

  // 1. Ambil data pengaturan dari backend saat halaman dibuka
  useEffect(() => {
    fetch('http://localhost:3000/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          if (data.greenhouse) setGreenhouse(data.greenhouse);
          if (data.location) setLocation(data.location);
          if (data.timezone) setTimezone(data.timezone);
          if (data.interval) setInterval(data.interval);
          if (data.alerts) setAlerts(data.alerts);
          if (data.limits) setLimits(data.limits);
        }
      })
      .catch((err) => console.error("Gagal mengambil pengaturan:", err));
  }, []);

  // 2. Fungsi untuk mengirim perubahan ke backend saat tombol Simpan diklik
  const handleSaveChanges = async () => {
    const payload = {
      greenhouse,
      location,
      timezone,
      interval,
      alerts,
      limits,
    };

    try {
      const response = await fetch('http://localhost:3000/api/settings', {
        method: 'POST', // atau 'PUT' tergantung backend temanmu
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000); // Notifikasi hilang otomatis setelah 3 detik
      } else {
        alert("Gagal menyimpan pengaturan ke backend.");
      }
    } catch (err) {
      console.error("Error saat menyimpan:", err);
      alert("Terjadi kesalahan koneksi ke backend.");
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="KONFIGURASI SISTEM"
        title="Pengaturan"
        desc="Kelola profil, batas sensor, dan preferensi notifikasi."
      />
      <section className="panel settings-panel">
        <div className="panel-heading">
          <div>
            <h3>Profil Greenhouse</h3>
            <p>Informasi dasar lokasi monitoring</p>
          </div>
        </div>
        <div className="form-grid">
          <label>
            Nama Greenhouse
            <input
              value={greenhouse}
              onChange={(e) => setGreenhouse(e.target.value)}
            />
          </label>
          <label>
            Lokasi
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </label>
          <label>
            Zona waktu
            <select value={timezone} onChange={(e) => setTimezone(e.target.value)}>
              <option>WIB (UTC+7)</option>
              <option>WITA (UTC+8)</option>
              <option>WIT (UTC+9)</option>
            </select>
          </label>
          <label>
            Interval pembacaan
            <select
              value={interval}
              onChange={(e) => setInterval(e.target.value)}
            >
              <option>Setiap 5 menit</option>
              <option>Setiap 15 menit</option>
              <option>Setiap 30 menit</option>
              <option>Setiap 1 jam</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel settings-panel">
        <div className="panel-heading">
          <div>
            <h3>Notifikasi</h3>
            <p>Atur notifikasi yang ingin Anda terima.</p>
          </div>
        </div>
        <div className="toggle-list">
          {[
            {
              title: "Peringatan batas sensor",
              desc: "Notifikasi saat sensor melewati batas optimal",
            },
            {
              title: "Sensor tidak terhubung",
              desc: "Peringatan jika sensor offline lebih dari 5 menit",
            },
            {
              title: "Laporan harian",
              desc: "Ringkasan kondisi setiap pukul 08:00",
            },
          ].map((item, i) => (
            <div className="toggle-row" key={item.title}>
              <div>
                <b>{item.title}</b>
                <small>{item.desc}</small>
              </div>
              <button
                className={`switch ${alerts[i] ? "on" : ""}`}
                onClick={() =>
                  setAlerts((old) => old.map((v, j) => (j === i ? !v : v)))
                }
                aria-label={`Toggle ${item.title}`}
              >
                <i />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="panel settings-panel limits-panel">
        <div className="panel-heading">
          <div>
            <h3>Batas Optimal Sensor</h3>
            <p>Rentang aman untuk masing-masing sensor</p>
          </div>
          {/* Hubungkan tombol simpan ke fungsi handleSaveChanges */}
          <button className="primary-button" onClick={handleSaveChanges}>
            <Save size={15} /> Simpan Perubahan
          </button>
        </div>
        <div className="limits-table">
          <div className="limits-head">
            <span>SENSOR</span>
            <span>SATUAN</span>
            <span>MINIMUM</span>
            <span>MAKSIMUM</span>
            <span>STATUS</span>
          </div>
          {limits.map((item, index) => (
            <div className="limits-row" key={item.name}>
              <b>{item.name}</b>
              <span>{item.unit}</span>
              <input 
                value={item.min} 
                onChange={(e) => {
                  const val = e.target.value;
                  setLimits(limits.map((l, i) => i === index ? { ...l, min: val } : l));
                }}
              />
              <input 
                value={item.max} 
                onChange={(e) => {
                  const val = e.target.value;
                  setLimits(limits.map((l, i) => i === index ? { ...l, max: val } : l));
                }}
              />
              <span className="active-tag">AKTIF</span>
            </div>
          ))}
        </div>
        {saved && (
          <p className="save-note" style={{ color: "green", marginTop: "10px" }}>
            ✓ Pengaturan berhasil disimpan ke backend!
          </p>
        )}
      </section>
    </>
  );
}

export default Pengaturan;