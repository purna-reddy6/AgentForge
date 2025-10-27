'use client';
import { Menu, Bell, Search, Shield } from 'lucide-react';

export default function Header({ title, subtitle, onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle btn btn-icon btn-secondary" onClick={onMenuToggle} aria-label="Toggle menu">
          <Menu size={18} />
        </button>
        <div>
          <div className="header-title">{title}</div>
          {subtitle && <div className="header-subtitle">{subtitle}</div>}
        </div>
      </div>

      <div className="header-right">
        {/* Sovereign badge */}
        <div className="glass-btn" style={{ padding: '5px 12px', fontSize: 11, gap: 5 }}>
          <Shield size={11} style={{ color: 'var(--sovereign-secondary)' }} />
          <span style={{ color: 'var(--sovereign-secondary)', fontWeight: 600, letterSpacing: '0.04em' }}>
            SOVEREIGN
          </span>
        </div>

        <button className="btn btn-icon btn-secondary" aria-label="Search">
          <Search size={15} />
        </button>

        <div style={{ position: 'relative' }}>
          <button className="btn btn-icon btn-secondary" aria-label="Notifications">
            <Bell size={15} />
          </button>
          <span style={{
            position: 'absolute', top: 5, right: 5,
            width: 6, height: 6,
            background: 'var(--color-danger)',
            borderRadius: '50%',
            border: '1.5px solid var(--bg-primary)',
          }} />
        </div>

        {/* Avatar */}
        <div style={{
          width: 30, height: 30,
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--accent-primary) 0%, #8b89f0 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 700, color: 'white',
          cursor: 'pointer',
          boxShadow: '0 1px 4px rgba(88,86,214,0.3)',
          flexShrink: 0,
        }}>
          SO
        </div>
      </div>
    </header>
  );
}
