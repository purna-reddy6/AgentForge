'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, AlertTriangle, XOctagon, Activity, Power, Eye,
  RefreshCcw, Filter, Terminal, CheckCircle, AlertCircle,
} from 'lucide-react';
import { agentFleet, liveLogEntries } from '@/data/mockData';

const severityAlerts = [
  {
    id: 'alert-001', severity: 'critical', agent: 'SecuritySentinel Zeta',
    message: 'Attempted privilege escalation blocked — user: ext-contractor-09',
    time: '18:30:42', acknowledged: false,
  },
  {
    id: 'alert-002', severity: 'warning', agent: 'SecuritySentinel Zeta',
    message: 'Elevated traffic from 192.168.4.x subnet — monitoring continues',
    time: '18:31:30', acknowledged: false,
  },
  {
    id: 'alert-003', severity: 'warning', agent: 'DocuProcessor Alpha',
    message: 'OCR confidence below threshold (0.72) for batch INV-2026-Q2-087 page 34',
    time: '18:30:48', acknowledged: true,
  },
  {
    id: 'alert-004', severity: 'info', agent: 'RAGAssist Delta',
    message: 'Knowledge base index 3 days stale — automated refresh recommended',
    time: '18:30:08', acknowledged: true,
  },
];

const severityConfig = {
  critical: { color: 'var(--color-danger)', bg: 'var(--color-danger-bg)', icon: XOctagon, label: 'CRITICAL' },
  warning: { color: 'var(--color-warning)', bg: 'var(--color-warning-bg)', icon: AlertTriangle, label: 'WARNING' },
  info: { color: 'var(--color-info)', bg: 'var(--color-info-bg)', icon: AlertCircle, label: 'INFO' },
};

export default function MissionControlPage() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [killConfirm, setKillConfirm] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredLogs = filter === 'all'
    ? liveLogEntries
    : liveLogEntries.filter(l => l.level === filter);

  return (
    <div>
      <div className="page-title-block">
        <h2>Mission Control</h2>
        <p>Real-time agent execution monitoring, deviation alerts, and emergency kill switches.</p>
      </div>

      {/* Alert Panel */}
      <motion.div
        className="page-section"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="section-header">
          <div className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <AlertTriangle size={20} style={{ color: 'var(--color-warning)' }} />
            Active Alerts
          </div>
          <span className="badge badge-danger">{severityAlerts.filter(a => !a.acknowledged).length} Unacknowledged</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {severityAlerts.map((alert, i) => {
            const cfg = severityConfig[alert.severity];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                  padding: 'var(--space-md)', borderRadius: 'var(--radius-md)',
                  background: cfg.bg, border: `1px solid ${cfg.color}22`,
                  opacity: alert.acknowledged ? 0.5 : 1,
                }}
              >
                <Icon size={18} style={{ color: cfg.color, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center', marginBottom: 2 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: cfg.color }}>{cfg.label}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>· {alert.agent} · {alert.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>{alert.message}</div>
                </div>
                {!alert.acknowledged && (
                  <button className="btn btn-sm btn-secondary">Acknowledge</button>
                )}
                {alert.acknowledged && (
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    <CheckCircle size={12} style={{ verticalAlign: 'middle' }} /> ACK
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Kill Switch Panel + Live Console */}
      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
        {/* Kill Switch Panel */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="card-header">
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <Power size={16} style={{ color: 'var(--color-danger)' }} />
              Emergency Kill Switches
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {agentFleet.map(agent => {
              const isConfirming = killConfirm === agent.id;
              return (
                <div
                  key={agent.id}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px var(--space-md)', borderRadius: 'var(--radius-md)',
                    background: isConfirming ? 'var(--color-danger-bg)' : 'var(--bg-primary)',
                    border: `1px solid ${isConfirming ? 'rgba(239,68,68,0.3)' : 'var(--glass-border)'}`,
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <span className={`status-dot ${agent.status === 'active' ? 'active' : agent.status === 'warning' ? 'warning' : 'idle'}`} />
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                      {agent.name.split(' ')[0]}
                    </span>
                  </div>
                  {isConfirming ? (
                    <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => setKillConfirm(null)}
                      >
                        <XOctagon size={12} /> CONFIRM KILL
                      </button>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => setKillConfirm(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => setKillConfirm(agent.id)}
                      disabled={agent.status === 'idle'}
                      style={{ opacity: agent.status === 'idle' ? 0.3 : 1 }}
                    >
                      <Power size={12} /> Kill
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{
            marginTop: 'var(--space-lg)', padding: 'var(--space-md)',
            background: 'var(--color-danger-bg)', borderRadius: 'var(--radius-md)',
            fontSize: 11, color: 'var(--color-danger)', lineHeight: 1.5,
          }}>
            <strong>⚠ Kill Switch Protocol:</strong> Terminating an agent will immediately halt all
            in-progress tasks, rollback uncommitted transactions, and send a SOC notification.
            This action requires L3 authorization in production.
          </div>
        </motion.div>

        {/* Live Console */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="card-header">
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
              <Terminal size={16} style={{ color: 'var(--accent-secondary)' }} />
              Live Execution Console
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
              {['all', 'info', 'success', 'warn', 'error'].map(f => (
                <button
                  key={f}
                  className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setFilter(f)}
                  style={{ padding: '3px 10px', fontSize: 10, textTransform: 'uppercase' }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="console-log" style={{ maxHeight: 420, fontSize: 11.5 }}>
            {filteredLogs.map((entry, i) => (
              <div key={i} className="log-entry" style={{ borderBottom: '1px solid rgba(99,128,255,0.04)', padding: '4px 0' }}>
                <span className="log-time">{entry.time}</span>
                <span className={`log-level ${entry.level}`}>{entry.level.toUpperCase().padEnd(7)}</span>
                <span className="log-message">
                  <span style={{ color: 'var(--accent-secondary)', fontWeight: 500 }}>[{entry.agent}]</span>{' '}
                  {entry.message}
                </span>
              </div>
            ))}
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)',
            borderTop: '1px solid var(--glass-border)',
          }}>
            <div className="flex-gap-sm">
              <Activity size={14} style={{ color: 'var(--color-success)' }} />
              <span style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 600 }}>LIVE STREAM ACTIVE</span>
            </div>
            <button className="btn btn-sm btn-secondary">
              <RefreshCcw size={12} /> Clear
            </button>
          </div>
        </motion.div>
      </div>

      {/* Agent Deviation Tracker */}
      <motion.div
        className="card page-section"
        style={{ marginTop: 'var(--space-xl)' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="card-header">
          <div className="card-title">Agent Deviation History</div>
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Last 30 days</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Total Deviations</th>
                <th>Severity</th>
                <th>Last Deviation</th>
                <th>Kill Switch</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {agentFleet.map(agent => (
                <tr key={agent.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{agent.name}</td>
                  <td>
                    <span className={`badge ${agent.deviations === 0 ? 'badge-success' : agent.deviations > 3 ? 'badge-danger' : 'badge-warning'}`}>
                      {agent.deviations}
                    </span>
                  </td>
                  <td>
                    {agent.deviations === 0 ? (
                      <span style={{ color: 'var(--color-success)', fontSize: 12 }}>None</span>
                    ) : agent.deviations > 3 ? (
                      <span style={{ color: 'var(--color-danger)', fontSize: 12 }}>High</span>
                    ) : (
                      <span style={{ color: 'var(--color-warning)', fontSize: 12 }}>Low</span>
                    )}
                  </td>
                  <td style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>
                    {agent.deviations > 0 ? '2026-05-04' : '—'}
                  </td>
                  <td>
                    {agent.killSwitchEnabled ? (
                      <span className="badge badge-danger">ENABLED</span>
                    ) : (
                      <span className="badge" style={{ color: 'var(--text-muted)', background: 'rgba(71,85,105,0.1)' }}>DISABLED</span>
                    )}
                  </td>
                  <td>
                    <span className="flex-gap-sm">
                      <span className={`status-dot ${agent.status === 'active' ? 'active' : agent.status === 'warning' ? 'warning' : 'idle'}`} />
                      <span style={{ textTransform: 'capitalize', fontSize: 12 }}>{agent.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
