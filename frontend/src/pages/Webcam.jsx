import React, { useState, useEffect } from "react";
import { Camera, Video } from "lucide-react";
import PageHeading from "../components/PageHeading";
import InfoRow from "../components/InfoRow";

function Webcam() {
  const [url, setUrl] = useState("http://192.168.1.100:8080/video");
  const [cameraName, setCameraName] = useState("Kamera Utama");
  const [quality, setQuality] = useState("1080p — Full HD");
  const [connected, setConnected] = useState(false);
  const [streamUrl, setStreamUrl] = useState("");

  // 1. Ambil status webcam dari backend saat halaman dimuat
  useEffect(() => {
    fetch('http://localhost:3000/api/webcam')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          if (data.url) setUrl(data.url);
          if (data.cameraName) setCameraName(data.cameraName);
          if (data.quality) setQuality(data.quality);
          if (data.connected) {
            setConnected(data.connected);
            setStreamUrl(data.url);
          }
        }
      })
      .catch((err) => console.error("Gagal mengambil status webcam:", err));
  }, []);

  // 2. Fungsi saat tombol "Hubungkan Kamera" ditekan
  const handleConnectCamera = async () => {
    const payload = {
      url,
      cameraName,
      quality,
      connected: true,
    };

    try {
      const response = await fetch('http://localhost:3000/api/webcam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setConnected(true);
        setStreamUrl(url); // Aktifkan stream video
      } else {
        alert("Gagal mengirim konfigurasi kamera ke backend.");
      }
    } catch (err) {
      console.error("Error koneksi webcam:", err);
      alert("Terjadi kesalahan saat menghubungkan ke backend.");
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="PEMANTAUAN VISUAL"
        title="Webcam Greenhouse"
        desc="Pantau kondisi tanaman dan area greenhouse secara langsung dari backend."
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
          <span className="quality-tag">{quality.split(" — ")[0]}</span>
        </div>

        {/* Tampilan Player Video / Placeholder */}
        <div className="camera-placeholder" style={{ position: "relative", overflow: "hidden" }}>
          {connected && streamUrl ? (
            // Jika terhubung, tampilkan stream MJPEG/video dari IP Camera/Backend
            <img 
              src={streamUrl} 
              alt="Live Stream" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={() => {
                alert("Gagal memuat stream dari URL tersebut.");
                setConnected(false);
              }}
            />
          ) : (
            <>
              <div className="offline-tag">● OFFLINE</div>
              <div className="camera-center">
                <Camera size={30} />
                <b>Webcam belum terhubung</b>
                <span>Atur URL stream atau alamat IP kamera melalui panel konfigurasi di bawah</span>
              </div>
              <small>1920 × 1080</small>
            </>
          )}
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
        
        {/* Tombol hubungkan terhubung ke fungsi backend */}
        <button
          className="primary-button full-button"
          onClick={handleConnectCamera}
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
        <InfoRow label="Status" value={connected ? "Streaming Aktif" : "Offline"} />
        <InfoRow label="Resolusi" value={connected ? quality : "—"} />
        <InfoRow label="Frame rate" value={connected ? "30 fps" : "0 fps"} />
        <InfoRow label="Durasi" value={connected ? "Live" : "00:00:00"} />
      </section>
    </>
  );
}

export default Webcam;