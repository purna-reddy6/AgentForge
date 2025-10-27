'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Bot, GitBranch, Shield, Database,
  DollarSign, Globe, Zap,
} from 'lucide-react';

const navItems = [
  { label: 'Overview', section: 'COMMAND CENTER' },
  { href: '/',               icon: LayoutDashboard, label: 'Dashboard',          badge: null },
  { href: '/agents',         icon: Bot,             label: 'Agent Registry',      badge: '6' },
  { href: '/orchestration',  icon: GitBranch,       label: 'Orchestration',       badge: null },
  { label: 'Operations', section: 'OPERATIONS' },
  { href: '/mission-control',icon: Shield,          label: 'Mission Control',     badge: '3' },
  { href: '/rag-pipeline',   icon: Database,        label: 'RAG Pipeline',        badge: null },
  { label: 'Governance', section: 'GOVERNANCE' },
  { href: '/finops',         icon: DollarSign,      label: 'FinOps & Compliance', badge: null },
  { href: '/infrastructure', icon: Globe,           label: 'Sovereign Infra',     badge: null },
];

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.25)',
            zIndex: 99, display: 'none',
            backdropFilter: 'blur(2px)',
          }}
        />
      )}
      <style>{`@media (max-width: 1024px) { .sidebar-overlay { display: block !important; } }`}</style>

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Zap size={16} />
          </div>
          <div>
            <h1>SAO</h1>
            <span>Agentic Orchestrator</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {navItems.map((item, i) => {
            if (item.section) {
              return <div key={i} className="sidebar-section-label">{item.section}</div>;
            }

            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon size={16} />
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </Link>
            );
          })}
        </nav>

        {/* System Status */}
        <div style={{ padding: 'var(--space-md)', borderTop: '1px solid var(--glass-border)' }}>
          <div style={{
            background: 'rgba(52,199,89,0.07)',
            border: '1px solid rgba(52,199,89,0.16)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 12px',
          }}>
            <div className="flex-gap-sm" style={{ marginBottom: 3 }}>
              <span className="status-dot active" />
              <span style={{ fontSize: 12, fontWeight: 600, color: '#1d8a41' }}>System Operational</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', paddingLeft: 15 }}>
              All nodes online · 5/6 agents active
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
