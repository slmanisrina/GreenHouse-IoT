import React from "react";
import { useState } from "react";
import { Download } from "lucide-react";
import PageHeading from "../components/PageHeading";
import SensorCard from "../components/SensorCard";
import { sensors } from "../data/sensors";

const periodConfig = {
  today: { label: "Hari Ini" },
  week: { label: "7 Hari" },
  month: { label: "30 Hari" },
};

function getPeriodData(values, period) {
  const pointCount = period === "today" ? 8 : period === "week" ? 7 : 11;
  return Array.from({ length: pointCount }, (_, index) => {
    const sourceIndex = Math.round(
      (index * (values.length - 1)) / (pointCount - 1),
    );
    const scale = period === "today" ? 1 : 0.97 + (index % 3) * 0.025;
    return Number((values[sourceIndex] * scale).toFixed(1));
  });
}

function Statistik() {
  const [period, setPeriod] = useState("today");
  const selectedPeriod = periodConfig[period];
  const periodSensors = sensors.map((sensor) => ({
    ...sensor,
    data: getPeriodData(sensor.data, period),
  }));

  return (
    <>
      <PageHeading
        eyebrow="ANALISIS DATA"
        title="Statistik Semua Sensor"
        desc="Analisis tren dan performa seluruh sensor greenhouse."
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
          <strong>8 / 8</strong>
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
        {periodSensors.map((sensor) => (
          <SensorCard key={sensor.name} sensor={sensor} />
        ))}
      </div>
    </>
  );
}

export default Statistik;
