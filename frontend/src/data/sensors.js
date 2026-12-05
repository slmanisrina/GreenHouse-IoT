
import {
  Thermometer,
  Droplets,
  FlaskConical,
  Waves,
  Sprout,
  Gauge,
} from 'lucide-react';

export const sensors = [
  { name: 'Suhu DHT22 1', subtitle: 'DHT22 · Sensor 1 · Area A', value: '28.6', unit: '°C', change: '+2.4%', icon: Thermometer, color: '#d88979', bg: '#fff1ed', min: '24.8 °C', avg: '27.2 °C', max: '30.1 °C', data: [24, 25, 24.7, 26.2, 25.5, 27.1, 26.3, 27.5, 27.1, 28.2, 27.8, 28.6] },
  { name: 'Kelembapan DHT22 1', subtitle: 'DHT22 · Sensor 1 · Area A', value: '72', unit: '%', change: '-1.2%', icon: Droplets, color: '#7399c8', bg: '#edf4ff', min: '68 %', avg: '72 %', max: '78 %', data: [78, 75, 76, 72, 74, 70, 72, 68, 71, 67, 70, 66] },
  { name: 'Suhu DHT22 2', subtitle: 'DHT22 · Sensor 2 · Area B', value: '27.9', unit: '°C', change: '+1.8%', icon: Thermometer, color: '#d88979', bg: '#fff1ed', min: '24.3 °C', avg: '26.8 °C', max: '29.7 °C', data: [23.8, 25, 24.6, 25.8, 25.2, 26.4, 26, 27.2, 26.7, 27.8, 27.3, 27.9] },
  { name: 'Kelembapan DHT22 2', subtitle: 'DHT22 · Sensor 2 · Area B', value: '74', unit: '%', change: '-0.8%', icon: Droplets, color: '#7399c8', bg: '#edf4ff', min: '69 %', avg: '74 %', max: '80 %', data: [80, 77, 78, 74, 76, 72, 74, 70, 73, 69, 72, 68] },
  { name: 'pH Air', subtitle: 'Sensor pH · Kolam', value: '6.8', unit: 'pH', change: '+0.3%', icon: FlaskConical, color: '#9c83c8', bg: '#f5efff', min: '6.5 pH', avg: '6.8 pH', max: '7.1 pH', data: [6.4, 6.6, 6.5, 6.7, 6.6, 6.8, 6.7, 6.9, 6.8, 7, 6.9, 7.1] },
  { name: 'Kekeruhan', subtitle: 'Sensor Turbidity · Kolam', value: '4.2', unit: 'NTU', change: '-1.1%', icon: Waves, color: '#59aaa3', bg: '#eaf8f6', min: '3.8 NTU', avg: '4.2 NTU', max: '4.7 NTU', data: [4.1, 4.3, 4.2, 4.4, 4.1, 4.3, 4, 4.2, 4.1, 4.4, 4.2, 4.3] },
  { name: 'Nutrisi Air', subtitle: 'Sensor TDS · Kolam', value: '842', unit: 'ppm', change: '+2.1%', icon: Sprout, color: '#d5ad55', bg: '#fff8e7', min: '788 ppm', avg: '826 ppm', max: '854 ppm', data: [780, 795, 790, 810, 805, 820, 815, 830, 824, 840, 835, 842] },
  { name: 'Level Tangki', subtitle: 'Sensor Ultrasonik · Tangki', value: '68', unit: '%', change: '-0.5%', icon: Gauge, color: '#679a8b', bg: '#edf7f3', min: '68 %', avg: '76 %', max: '84 %', data: [88, 85, 83, 80, 78, 76, 74, 72, 70, 69, 68, 68] },
];

export const chartBase = {
  chart: {
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { speed: 500 },
    fontFamily: 'Inter, sans-serif',
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 2.5 },
  grid: {
    borderColor: '#edf1ee',
    strokeDashArray: 4,
    padding: { left: 2, right: 8 },
  },
  xaxis: {
    categories: [
      '08:00', '10:00', '12:00', '14:00',
      '16:00', '18:00', '20:00', '22:00',
      '00:00', '02:00', '04:00', '06:00',
    ],
    labels: {
      style: { colors: '#9aa6a0', fontSize: '10px' },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { show: false },
  tooltip: { theme: 'light' },
  legend: { show: false },
};
