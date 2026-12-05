import React, { useState, useEffect } from "react";
import { Download } from "lucide-react";
import PageHeading from "../components/PageHeading";
import SensorCard from "../components/SensorCard";

const periodConfig = {
  today: { label: "Hari Ini", range: "today" },
  week: { label: "7 Hari", range: "week" },
  month: { label: "30 Hari", range: "month" },
};

function Statistik() {
  const [period, setPeriod] = useState("today");
  const [periodSensors, setPeriodSensors] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedPeriod = periodConfig[period];

  // Ambil data statistik dari backend setiap kali tombol periode/range diubah
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3000/api/sensors/chart?range=${period}`)
      .then((res) => res.json())
      .then((data) => {
        // Sesuaikan jika backend mengirim array langsung atau dibungkus objek
        if (Array.isArray(data)) {
          setPeriodSensors(data);
        } else if (data.sensors) {
          setPeriodSensors(data.sensors);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data statistik dari backend:", err);
        setLoading(false);
      });
  }, [period]);

  return (
    <>
      <PageHeading
        eyebrow="ANALISIS DATA"
        title="Statistik Semua Sensor"
        desc="Analisis tren dan performa seluruh sensor greenhouse dari backend."
        action={
          <div className="heading-actions">
            <div
              className="period-tabs"
              role="group"
              aria-label="Rentang waktu statistik"
            >
              {Object.entries(periodConfig).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  className={period === key ? "active" : ""}
                  aria-pressed={period === key}
                  onClick={() => setPeriod(key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              className="primary-button"
              type="button"
              onClick={() => window.print()}
            >
              <Download size={16} /> Ekspor Data
            </button>
          </div>
        }
      />
      <div className="period-caption">
        Menampilkan ringkasan data: <strong>{selectedPeriod.label}</strong>
      </div>
      <div className="summary-grid">
        <div className="summary-card">
          <span>Rata-rata Koneksi</span>
          <strong>96.8%</strong>
          <small className="green">Stabil</small>
        </div>
        <div className="summary-card">
          <span>Sensor Aktif</span>
          <strong>{periodSensors.length > 0 ? `${periodSensors.length} / 8` : "8 / 8"}</strong>
          <small className="green">Semua online</small>
        </div>
        <div className="summary-card">
          <span>Interval</span>
          <strong>30 mnt</strong>
          <small className="blue">Otomatis</small>
        </div>
        <div className="summary-card">
          <span>Total Data</span>
          <strong>
            {period === "today"
              ? "1.248"
              : period === "week"
                ? "8.736"
                : "37.440"}
          </strong>
          <small className="purple">{selectedPeriod.label}</small>
        </div>
      </div>
      
      <div className="sensor-grid statistics-grid">
        {loading ? (
          <p style={{ gridColumn: "span 4", textAlign: "center", padding: "40px" }}>
            Memuat data statistik dari backend...
          </p>
        ) : periodSensors.length > 0 ? (
          periodSensors.map((sensor) => (
            <SensorCard key={sensor.name || sensor.id} sensor={sensor} />
          ))
        ) : (
          <p style={{ gridColumn: "span 4", textAlign: "center", padding: "40px", color: "red" }}>
            Data statistik belum tersedia atau backend belum merespons endpoint chart.
          </p>
        )}
      </div>
    </>
  );
}

export default Statistik;