import React, { useState, useEffect } from "react";
import { Camera, Download } from "lucide-react";
import Chart from "react-apexcharts";
import PageHeading from "../components/PageHeading";
import SensorCard from "../components/SensorCard";
import SensorTable from "../components/SensorTable";
import { chartBase } from "../data/sensors"; // chartBase tetap bisa dipakai

function Overview() {
  // State untuk menampung data sensor dari backend
  const [sensorsData, setSensorsData] = useState([]);
  const [chartSeries, setChartSeries] = useState([
    { name: "Suhu", data: [] },
    { name: "Kelembapan", data: [] }
  ]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari backend saat halaman pertama kali dimuat
  useEffect(() => {
    fetch('http://localhost:3000/api/sensors/latest')
      .then((res) => res.json())
      .then((data) => {
        // Sesuaikan dengan format data yang dikirim oleh backend temanmu
        // Jika backend mengirim array sensor langsung:
        setSensorsData(data);
        
        // Contoh jika data chart juga mau di-update dari backend:
        // (Bisa disesuaikan jika endpoint chart berbeda, misal /api/sensors/chart)
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data dari backend:", err);
        setLoading(false);
      });
  }, []);

  const summary = [
    {
      label: "Koneksi Sensor",
      value: "96.8%",
      note: "Sangat baik",
      color: "green",
    },
    {
      label: "Sensor Terpasang",
      value: `${sensorsData.length > 0 ? sensorsData.length : 8} / 8`,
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
        desc="Pantau kondisi greenhouse secara real-time dari backend."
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

      {/* Grid Sensor Card */}
      <div className="sensor-grid">
        {loading ? (
          <p style={{ gridColumn: "span 4", textAlign: "center", padding: "20px" }}>
            Memuat data sensor dari backend...
          </p>
        ) : sensorsData.length > 0 ? (
          sensorsData.map((s) => (
            <SensorCard key={s.name || s.id} sensor={s} compact />
          ))
        ) : (
          <p style={{ gridColumn: "span 4", textAlign: "center", padding: "20px", color: "red" }}>
            Gagal terhubung ke backend atau data kosong. Pastikan backend aktif di port 3000.
          </p>
        )}
      </div>

      <section className="panel overview-chart">
        <div className="panel-heading">
          <div>
            <h3>Statistik Lingkungan</h3>
            <p>Perbandingan suhu dan kelembapan 24 jam terakhir</p>
          </div>
          <div className="period-tabs">
            <button className="active">24 Jam</button>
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
              data: [24, 25, 24.7, 26.2, 25.5, 27.1, 26.3, 27.5, 27.1, 28.2, 27.8, 28.6],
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