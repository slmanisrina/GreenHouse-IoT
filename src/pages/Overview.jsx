import React from "react";
import { Camera, Download } from "lucide-react";
import Chart from "react-apexcharts";
import PageHeading from "../components/PageHeading";
import SensorCard from "../components/SensorCard";
import SensorTable from "../components/SensorTable";
import { sensors, chartBase } from "../data/sensors";

function Overview() {
  const summary = [
    {
      label: "Koneksi Sensor",
      value: "96.8%",
      note: "Sangat baik",
      color: "green",
    },
    {
      label: "Sensor Terpasang",
      value: "8 / 8",
      note: "Semua aktif",
      color: "green",
    },
    {
      label: "Interval Pembacaan",
      value: "30 mnt",
      note: "Per pembacaan",
      color: "blue",
    },
    {
      label: "Total Pembacaan",
      value: "1.248",
      note: "Hari ini",
      color: "purple",
    },
  ];
  return (
    <>
      <PageHeading
        eyebrow="MONITORING GREENHOUSE"
        title="Ringkasan Kondisi"
        desc="Pantau kondisi greenhouse secara real-time."
        action={
          <button className="primary-button">
            <Download size={16} /> Ekspor Data
          </button>
        }
      />
      <div className="summary-grid">
        {summary.map((item) => (
          <div className="summary-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small className={item.color}>{item.note}</small>
          </div>
        ))}
      </div>
      <div className="sensor-grid">
        {sensors.map((s) => (
          <SensorCard key={s.name} sensor={s} compact />
        ))}
      </div>
      <section className="panel overview-chart">
        <div className="panel-heading">
          <div>
            <h3>Statistik Lingkungan</h3>
            <p>Perbandingan suhu dan kelembapan 24 jam terakhir</p>
          </div>
          <div className="period-tabs">
            <button>24 Jam</button>
            <button>7 Hari</button>
            <button>30 Hari</button>
          </div>
        </div>
        <div className="chart-legend">
          <span>
            <i className="legend-dot coral" /> Suhu (°C)
          </span>
          <span>
            <i className="legend-dot blue" /> Kelembapan (%)
          </span>
        </div>
        <Chart
          type="area"
          height={230}
          options={{
            ...chartBase,
            colors: ["#d88979", "#7399c8"],
            stroke: { curve: "smooth", width: 2.5 },
            fill: {
              type: "gradient",
              gradient: { opacityFrom: 0.16, opacityTo: 0.01 },
            },
            yaxis: [{ show: false }, { show: false, opposite: true }],
            xaxis: {
              ...chartBase.xaxis,
              labels: { style: { colors: "#9aa6a0", fontSize: "11px" } },
            },
          }}
          series={[
            {
              name: "Suhu",
              data: [
                24, 25, 24.7, 26.2, 25.5, 27.1, 26.3, 27.5, 27.1, 28.2, 27.8,
                28.6,
              ],
            },
            {
              name: "Kelembapan",
              data: [78, 75, 76, 72, 74, 70, 72, 68, 71, 67, 70, 66],
            },
          ]}
        />
      </section>
      <section className="panel webcam-preview">
        <div className="panel-heading">
          <div>
            <h3>Live Webcam</h3>
            <p>
              <span className="status-dot red" /> Kamera utama · Area greenhouse
            </p>
          </div>
          <button className="text-button">Lihat penuh →</button>
        </div>
        <div className="camera-placeholder small-camera">
          <div className="offline-tag">● OFFLINE</div>
          <div className="camera-center">
            <Camera size={26} />
            <b>Webcam belum terhubung</b>
            <span>Hubungkan kamera melalui menu Webcam</span>
          </div>
          <small>1920 × 1080</small>
        </div>
      </section>
      <section className="panel table-panel">
        <div className="panel-heading">
          <div>
            <h3>Data Sensor Terbaru</h3>
            <p>Pembaruan data sensor terakhir</p>
          </div>
          <button className="text-button">Lihat semua data →</button>
        </div>
        <SensorTable />
      </section>
    </>
  );
}

export default Overview;
