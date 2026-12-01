-- 1. Buat Database
CREATE DATABASE IF NOT EXISTS gh_monitor;
USE gh_monitor;

-- 2. Tabel Riwayat Pembacaan Sensor
CREATE TABLE sensor_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    suhu_dht1 DECIMAL(4,1) NOT NULL,      -- contoh: 28.6 (°C)
    rh_dht1 DECIMAL(4,1) NOT NULL,        -- contoh: 72.0 (%)
    suhu_dht2 DECIMAL(4,1) NOT NULL,      -- contoh: 27.9 (°C)
    rh_dht2 DECIMAL(4,1) NOT NULL,        -- contoh: 74.0 (%)
    ph DECIMAL(3,1) NOT NULL,             -- contoh: 6.8 (pH)
    kekeruhan DECIMAL(4,1) NOT NULL,      -- contoh: 4.2 (NTU)
    tds INT NOT NULL,                     -- contoh: 842 (ppm)
    level_tangki INT NOT NULL,            -- contoh: 68 (%)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at)     -- mempercepat query grafik & riwayat
);

-- 3. Tabel Pengaturan Batas Sensor (Status Rendah / Optimal / Tinggi)
CREATE TABLE sensor_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    parameter_key VARCHAR(50) UNIQUE NOT NULL,
    label VARCHAR(100) NOT NULL,
    satuan VARCHAR(20) NOT NULL,
    min_optimal DECIMAL(6,2) NOT NULL,
    max_optimal DECIMAL(6,2) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Tabel Users (Untuk Login Admin GH)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'Administrator',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- DATA AWAL (SEEDING SESUAI DESAIN FIGMA)
-- ==========================================

-- Data Admin default
INSERT INTO users (name, email, password, role) VALUES 
('Admin GH', 'admin@ghmonitor.local', 'admin123', 'Administrator');

-- Data Batas Optimal Sensor
INSERT INTO sensor_settings (parameter_key, label, satuan, min_optimal, max_optimal) VALUES
('suhu_dht1', 'Suhu DHT22 1', '°C', 22.0, 30.0),
('rh_dht1', 'Kelembapan DHT22 1', '%', 60.0, 80.0),
('suhu_dht2', 'Suhu DHT22 2', '°C', 22.0, 30.0),
('rh_dht2', 'Kelembapan DHT22 2', '%', 60.0, 80.0),
('ph', 'pH Air', 'pH', 5.8, 6.8),
('kekeruhan', 'Kekeruhan', 'NTU', 0.0, 5.0),
('tds', 'TDS', 'ppm', 700, 1000),
('level_tangki', 'Level Tangki', '%', 30, 100);

-- Data Dummy Awal (4 baris persis seperti di tabel Figma)
INSERT INTO sensor_logs (suhu_dht1, rh_dht1, suhu_dht2, rh_dht2, ph, kekeruhan, tds, level_tangki, created_at) VALUES
(27.5, 74.0, 27.1, 76.0, 6.7, 4.2, 826, 75, NOW() - INTERVAL 90 MINUTE),
(27.8, 73.0, 27.3, 75.0, 6.8, 4.1, 831, 72, NOW() - INTERVAL 60 MINUTE),
(28.2, 71.0, 27.6, 73.0, 6.9, 4.3, 838, 70, NOW() - INTERVAL 30 MINUTE),
(28.6, 72.0, 27.9, 74.0, 6.8, 4.2, 842, 68, NOW());data_sensorsensor_logssensor_settings