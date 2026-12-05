import React from "react";
import { useState } from "react";
import { Save } from "lucide-react";
import PageHeading from "../components/PageHeading";

function Pengaturan() {
  const [alerts, setAlerts] = useState([true, true, false]);
  const [interval, setInterval] = useState("Setiap 30 menit");
  const [greenhouse, setGreenhouse] = useState("Greenhouse Utama");
  const [location, setLocation] = useState("Kebun Hidroponik A");
  const [saved, setSaved] = useState(false);
  const limits = [
    { name: "Suhu DHT22 1", unit: "°C", min: "24.8", max: "30.1" },
    { name: "Kelembapan DHT22 1", unit: "%", min: "68", max: "78" },
    { name: "Suhu DHT22 2", unit: "°C", min: "24.3", max: "29.7" },
    { name: "Kelembapan DHT22 2", unit: "%", min: "69", max: "80" },
    { name: "pH Air", unit: "pH", min: "6.5", max: "7.1" },
    { name: "Kekeruhan", unit: "NTU", min: "3.8", max: "4.7" },
    { name: "Nutrisi Air", unit: "ppm", min: "788", max: "854" },
    { name: "Level Tangki", unit: "%", min: "68", max: "84" },
  ];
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
            <select defaultValue="WIB (UTC+7)">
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
          <button className="primary-button" onClick={() => setSaved(true)}>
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
          {limits.map((item) => (
            <div className="limits-row" key={item.name}>
              <b>{item.name}</b>
              <span>{item.unit}</span>
              <input defaultValue={item.min} />
              <input defaultValue={item.max} />
              <span className="active-tag">AKTIF</span>
            </div>
          ))}
        </div>
        {saved && (
          <p className="save-note">
            ✓ Pengaturan berhasil disimpan pada tampilan ini.
          </p>
        )}
      </section>
    </>
  );
}

export default Pengaturan;
