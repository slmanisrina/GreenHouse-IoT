import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';

function Header() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(now).toLocaleUpperCase('id-ID');
  const timeLabel = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).format(now);
  const hour = now.getHours();
  const greeting = hour < 11 ? 'pagi' : hour < 15 ? 'siang' : hour < 18 ? 'sore' : 'malam';

  return (
    <header className="topbar">
      <div className="greeting">
        <span className="date-line">{dateLabel}</span>
        <h2>Selamat {greeting}, Admin</h2>
      </div>
      <div className="top-actions">
        <span className="live-pill"><i /> Live update <strong>{timeLabel}</strong></span>
        <button className="icon-button notification" aria-label="Notifikasi">
          <Bell size={18} /><i />
        </button>
        <div className="profile">
          <span className="avatar">AD</span>
          <div><b>Admin GH</b><small>Administrator</small></div>
        </div>
      </div>
    </header>
  );
}

export default Header;
