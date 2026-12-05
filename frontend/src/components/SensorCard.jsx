import React from "react";
import Chart from "react-apexcharts";
import { MoreHorizontal } from "lucide-react";
import { chartBase } from "../data/sensors";

function MiniChart({ sensor, height = 82 }) {
  return (
    <Chart
      type="area"
      height={height}
      options={{
        ...chartBase,
        colors: [sensor.color],
        fill: {
          type: "gradient",
          gradient: {
            shadeIntensity: 1,
            opacityFrom: 0.22,
            opacityTo: 0.025,
            stops: [0, 90, 100],
          },
        },
        xaxis: { ...chartBase.xaxis, labels: { show: false } },
        grid: { show: false },
        yaxis: { show: false },
      }}
      series={[{ name: sensor.name, data: sensor.data }]}
    />
  );
}

function SensorCard({ sensor, compact = false }) {
  const Icon = sensor.icon;
  return (
    <article className={`sensor-card ${compact ? "compact" : ""}`}>
      <div className="sensor-top">
        <div className="sensor-ident">
          <span
            className="sensor-icon"
            style={{ color: sensor.color, background: sensor.bg }}
          >
            <Icon size={17} />
          </span>
          <div>
            <h3>{sensor.name}</h3>
            <p>{sensor.subtitle}</p>
          </div>
        </div>
        <button className="icon-button" aria-label="Opsi sensor">
          <MoreHorizontal size={18} />
        </button>
      </div>
      <div className="sensor-value-row">
        <div>
          <strong>{sensor.value}</strong>
          <span>{sensor.unit}</span>
        </div>
        <span
          className={`change ${sensor.change.startsWith("+") ? "positive" : "negative"}`}
        >
          {sensor.change}
        </span>
      </div>
      <div className="sensor-stats">
        <div>
          <small>MINIMUM</small>
          <b>{sensor.min}</b>
        </div>
        <div>
          <small>RATA-RATA</small>
          <b>{sensor.avg}</b>
        </div>
        <div>
          <small>MAKSIMUM</small>
          <b>{sensor.max}</b>
        </div>
      </div>
      <MiniChart sensor={sensor} />
    </article>
  );
}

export default SensorCard;
