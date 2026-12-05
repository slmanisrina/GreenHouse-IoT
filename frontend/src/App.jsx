import React from 'react';
import { useState } from 'react';
import { Leaf, LayoutDashboard, ChartNoAxesCombined, Camera, Settings, Menu, CircleHelp } from 'lucide-react';
import Header from './components/Header';
import Overview from './pages/Overview';
import Statistik from './pages/Statistik';
import Webcam from './pages/Webcam';
import Pengaturan from './pages/Pengaturan';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'statistik', label: 'Statistik', icon: ChartNoAxesCombined },
  { id: 'webcam', label: 'Webcam', icon: Camera },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export default function App() {
  const [active, setActive] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const pages = {
    overview: <Overview />,
    statistik: <Statistik />,
    webcam: <Webcam />,
    pengaturan: <Pengaturan />,
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Leaf size={21} /></span>
          <div><b>GH Monitor</b><small>SMART GREENHOUSE</small></div>
        </div>
        <button className="collapse-button" type="button"
          onClick={() => {
            if (window.matchMedia('(max-width: 700px)').matches) setMobileOpen(false);
            else setSidebarCollapsed((collapsed) => !collapsed);
          }}
          aria-label={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
          title={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}>
          <Menu size={16} />
          <span>{sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}</span>
        </button>
        <nav>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-link ${active === id ? 'active' : ''}`}
              onClick={() => { setActive(id); setMobileOpen(false); }}>
              <Icon size={17} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="online-card">
            <div><i /> <b>Sistem Online</b></div>
            <p>Semua sensor berfungsi dengan baik.</p>
            <span className="online-progress"><i /></span>
          </div>
          <div className="sidebar-help"><CircleHelp size={15} /> Pusat bantuan</div>
        </div>
      </aside>
      <main className="main-area">
        <Header />
        <div className="mobile-top">
          <button className="icon-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Buka menu"><Menu /></button>
          <b>GH Monitor</b>
        </div>
        <div className="content-scroll">
          <div className="content-inner">
            {pages[active]}
            <footer>© 2025 GH Monitor System <span>Data sensor diperbarui pada 10:32 WIB</span></footer>
          </div>
        </div>
      </main>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" />}
    </div>
  );
}
