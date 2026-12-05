import React from "react";
import { useState } from "react";
import { Camera, Video } from "lucide-react";
import PageHeading from "../components/PageHeading";
import InfoRow from "../components/InfoRow";

function Webcam() {
  const [url, setUrl] = useState("http://192.168.1.100:8080/video");
  const [cameraName, setCameraName] = useState("Kamera Utama");
  const [quality, setQuality] = useState("1080p — Full HD");
  const [connected, setConnected] = useState(false);
  return (
    <>
      <PageHeading
        eyebrow="PEMANTAUAN VISUAL"
        title="Webcam Greenhouse"
        desc="Pantau kondisi tanaman dan area greenhouse secara langsung."
      />
      <section className="panel camera-panel">
        <div className="panel-heading">
          <div>
            <h3>{cameraName}</h3>
            <p>
              <span
                className={`status-dot ${connected ? "green-dot" : "red"}`}
              />{" "}
              {connected ? "Terhubung · Streaming aktif" : "Tidak terhubung"}
            </p>
          </div>
          <span className="quality-tag">HD 1080P</span>
        </div>
        <div className="camera-placeholder">
          <div className="offline-tag">
            ● {connected ? "CONNECTING" : "OFFLINE"}
          </div>
          <div className="camera-center">
            <Camera size={30} />
            <b>
              {connected
                ? "Menyiapkan koneksi kamera…"
                : "Webcam belum terhubung"}
            </b>
            <span>
              {connected
                ? "Periksa URL stream dan koneksi perangkat"
                : "Atur URL stream atau alamat IP kamera melalui panel konfigurasi"}
            </span>
          </div>
          <small>1920 × 1080</small>
        </div>
      </section>
      <section className="panel form-panel">
        <div className="panel-heading">
          <div>
            <h3>Konfigurasi Kamera</h3>
            <p>Hubungkan dan atur sumber kamera.</p>
          </div>
        </div>
        <label>
          URL Stream / IP Camera
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="http://192.168.1.100:8080/video"
          />
        </label>
        <label>
          Nama Kamera
          <input
            value={cameraName}
            onChange={(e) => setCameraName(e.target.value)}
            placeholder="Kamera Utama"
          />
        </label>
        <label>
          Kualitas Video
          <select value={quality} onChange={(e) => setQuality(e.target.value)}>
            <option>1080p — Full HD</option>
            <option>720p — HD</option>
            <option>480p — SD</option>
          </select>
        </label>
        <button
          className="primary-button full-button"
          onClick={() => setConnected(true)}
        >
          <Video size={16} /> Hubungkan Kamera
        </button>
      </section>
      <section className="panel info-panel">
        <div className="panel-heading">
          <div>
            <h3>Informasi Stream</h3>
            <p>Status koneksi kamera saat ini</p>
          </div>
        </div>
        <InfoRow label="Status" value={connected ? "Connecting" : "Offline"} />
        <InfoRow label="Resolusi" value={connected ? quality : "—"} />
        <InfoRow label="Frame rate" value="0 fps" />
        <InfoRow label="Durasi" value="00:00:00" />
      </section>
    </>
  );
}

export default Webcam;
