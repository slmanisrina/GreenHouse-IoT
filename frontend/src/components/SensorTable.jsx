import React from 'react';
function SensorTable() {
  return <div className="table-wrap"><table><thead><tr><th>WAKTU</th><th>SUHU DHT 1</th><th>RH DHT 1</th><th>SUHU DHT 2</th><th>RH DHT 2</th><th>pH</th><th>KEKERUHAN</th><th>TDS</th><th>LEVEL TANGKI</th></tr></thead><tbody>{['10:32:00','10:02:00','09:32:00','09:02:00'].map((time,i)=><tr key={time}><td>{time}</td><td>{(28.6-i*.3).toFixed(1)} °C</td><td>{72-i}%</td><td>{(27.9-i*.2).toFixed(1)} °C</td><td>{74-i}%</td><td>6.8</td><td>4.2 NTU</td><td>842 ppm</td><td>68%</td></tr>)}</tbody></table></div>;
}

export default SensorTable;
