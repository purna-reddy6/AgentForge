'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe, Server, Shield, MapPin, Wifi, Clock,
  CheckCircle, AlertTriangle, X, Layers,
} from 'lucide-react';
import { sovereignRegions } from '@/data/mockData';

const fadeIn = (i) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.08, duration: 0.4 },
});

const statusColors = {
  operational: 'var(--color-success)',
  degraded: 'var(--color-warning)',
  offline: 'var(--color-danger)',
};

export default function InfrastructurePage() {
  const [selected, setSelected] = useState(null);
  const totalWorkloads = sovereignRegions.reduce((sum, r) => sum + r.workloads, 0);

  return (
    <div>
      <div className="page-title-block">
        <h2>Sovereign Infrastructure</h2>
        <p>Data residency mapping, deployment topology, and sovereign compliance across regions.</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Active Regions', value: sovereignRegions.length, icon: Globe, variant: 'accent' },
          { label: 'Total Workloads', value: totalWorkloads, icon: Layers, variant: 'sovereign' },
          { label: 'On-Premise Nodes', value: sovereignRegions.filter(r => r.provider.includes('BullSequana')).length, icon: Server, variant: 'success' },
          { label: 'Data Residency', value: '100%', icon: Shield, variant: 'success' },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div key={kpi.label} className={`card kpi-card ${kpi.variant}`} {...fadeIn(i)}>
              <div className={`kpi-icon ${kpi.variant}`}><Icon size={20} /></div>
              <div className="card-title" style={{ marginBottom: 6 }}>{kpi.label}</div>
              <div className="card-value">{kpi.value}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Map + Detail Panel */}
      <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', marginBottom: 'var(--space-xl)' }}>
        {/* World Map */}
        <motion.div className="card" {...fadeIn(4)} style={{ position: 'relative', minHeight: 420 }}>
          <div className="card-header">
            <div className="card-title">Deployment Topology</div>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Click a node to inspect</span>
          </div>
          <div style={{
            position: 'relative', width: '100%', height: 360,
            background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}>
            {/* Simplified world outline via SVG */}
            <svg viewBox="0 0 100 70" style={{ width: '100%', height: '100%', opacity: 0.15 }}>
              {/* Europe rough outline */}
              <path d="M42 20 L55 18 L60 22 L58 30 L52 35 L48 38 L44 36 L40 30 L42 24 Z" fill="none" stroke="var(--accent-tertiary)" strokeWidth="0.3" />
              {/* Africa */}
              <path d="M44 38 L52 36 L55 42 L54 55 L48 60 L42 55 L40 45 Z" fill="none" stroke="var(--accent-tertiary)" strokeWidth="0.3" />
              {/* Asia */}
              <path d="M58 20 L75 18 L85 25 L82 35 L78 45 L70 50 L62 45 L58 35 Z" fill="none" stroke="var(--accent-tertiary)" strokeWidth="0.3" />
              {/* Americas */}
              <path d="M15 15 L30 12 L35 20 L32 35 L28 45 L22 55 L18 50 L15 40 L12 30 Z" fill="none" stroke="var(--accent-tertiary)" strokeWidth="0.3" />
              {/* Grid */}
              {[20, 35, 50].map(y => (
                <line key={`h${y}`} x1="0" y1={y} x2="100" y2={y} stroke="var(--glass-border)" strokeWidth="0.2" strokeDasharray="2 2" />
              ))}
              {[25, 50, 75].map(x => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="70" stroke="var(--glass-border)" strokeWidth="0.2" strokeDasharray="2 2" />
              ))}
            </svg>

            {/* Region Nodes */}
            {sovereignRegions.map((region, i) => (
              <motion.div
                key={region.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.15, type: 'spring', stiffness: 200 }}
                onClick={() => setSelected(region.id === selected ? null : region.id)}
                style={{
                  position: 'absolute',
                  left: `${region.x}%`,
                  top: `${region.y}%`,
                  transform: 'translate(-50%, -50%)',
                  cursor: 'pointer',
                  zIndex: selected === region.id ? 10 : 1,
                }}
              >
                {/* Pulse ring */}
                <div style={{
                  position: 'absolute', inset: -8,
                  borderRadius: '50%',
                  border: `2px solid ${statusColors[region.status]}`,
                  opacity: selected === region.id ? 0.6 : 0.2,
                  animation: region.status === 'operational' ? 'pulse-glow 3s infinite' : 'none',
                }} />
                {/* Node */}
                <div style={{
                  width: selected === region.id ? 20 : 14,
                  height: selected === region.id ? 20 : 14,
                  borderRadius: '50%',
                  background: statusColors[region.status],
                  boxShadow: `0 0 12px ${statusColors[region.status]}88`,
                  transition: 'all var(--transition-fast)',
                  border: '2px solid var(--bg-primary)',
                }} />
                {/* Label */}
                <div style={{
                  position: 'absolute', top: '100%', left: '50%',
                  transform: 'translateX(-50%)',
                  marginTop: 6, whiteSpace: 'nowrap',
                  fontSize: 9, fontWeight: 600,
                  color: selected === region.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  textAlign: 'center',
                }}>
                  {region.name}
                </div>
                {/* Connection lines to other nodes */}
              </motion.div>
            ))}

            {/* Connection Lines */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              {sovereignRegions.slice(0, -1).map((r, i) => {
                const next = sovereignRegions[i + 1];
                return (
                  <line
                    key={`conn-${i}`}
                    x1={`${r.x}%`} y1={`${r.y}%`}
                    x2={`${next.x}%`} y2={`${next.y}%`}
                    stroke="var(--glass-border)"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                  />
                );
              })}
            </svg>
          </div>
        </motion.div>

        {/* Detail Panel */}
        <motion.div className="card" {...fadeIn(5)} style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <div className="card-title">Region Details</div>
          </div>
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ flex: 1 }}
              >
                {(() => {
                  const r = sovereignRegions.find(x => x.id === selected);
                  if (!r) return null;
                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{r.name}</div>
                          <div className="flex-gap-sm" style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4 }}>
                            <MapPin size={12} /> {r.location}
                          </div>
                        </div>
                        <button className="btn btn-icon btn-secondary" onClick={() => setSelected(null)}>
                          <X size={14} />
                        </button>
                      </div>

                      <div className="divider" style={{ margin: '8px 0' }} />

                      {[
                        { label: 'Provider', value: r.provider, icon: Server },
                        { label: 'Status', value: r.status, icon: CheckCircle },
                        { label: 'Workloads', value: r.workloads, icon: Layers },
                        { label: 'Data Residency', value: r.dataResidency, icon: Shield },
                        { label: 'Latency', value: r.latency, icon: Wifi },
                      ].map(item => {
                        const Icon = item.icon;
                        return (
                          <div key={item.label} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '8px 12px', background: 'var(--bg-primary)',
                            borderRadius: 'var(--radius-sm)',
                          }}>
                            <div className="flex-gap-sm" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                              <Icon size={14} style={{ color: 'var(--text-muted)' }} />
                              {item.label}
                            </div>
                            <span style={{
                              fontSize: 12, fontWeight: 600,
                              color: item.label === 'Status'
                                ? statusColors[r.status]
                                : 'var(--text-primary)',
                              textTransform: item.label === 'Status' ? 'capitalize' : 'none',
                            }}>
                              {item.value}
                            </span>
                          </div>
                        );
                      })}

                      <div style={{ marginTop: 'var(--space-sm)' }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          Compliance Certifications
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {r.compliance.map(c => (
                            <span key={c} className="badge badge-success">{c}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  flex: 1, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-xl)',
                }}
              >
                <Globe size={40} style={{ marginBottom: 'var(--space-md)', opacity: 0.3 }} />
                <div style={{ fontSize: 14 }}>Select a region node on the map</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>Click to inspect deployment details</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Region Cards Grid */}
      <div className="section-header">
        <div className="section-title">All Regions</div>
      </div>
      <div className="grid-3">
        {sovereignRegions.map((region, i) => (
          <motion.div
            key={region.id}
            className="card"
            {...fadeIn(6 + i)}
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected(region.id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{region.name}</div>
                <div className="flex-gap-sm" style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
                  <MapPin size={11} /> {region.location}
                </div>
              </div>
              <div className="flex-gap-sm">
                <span className="status-dot" style={{ background: statusColors[region.status], boxShadow: `0 0 8px ${statusColors[region.status]}` }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: statusColors[region.status], textTransform: 'capitalize' }}>
                  {region.status}
                </span>
              </div>
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-sm)',
              padding: 'var(--space-sm)', background: 'var(--bg-primary)',
              borderRadius: 'var(--radius-sm)',
            }}>
              {[
                { l: 'Workloads', v: region.workloads },
                { l: 'Latency', v: region.latency },
                { l: 'Residency', v: region.dataResidency.split(' ')[0] },
              ].map(s => (
                <div key={s.l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.l}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>{s.v}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 'var(--space-md)' }}>
              <span className="badge badge-sovereign" style={{ fontSize: 10 }}>{region.provider.split('(')[0].trim()}</span>
              {region.compliance.slice(0, 2).map(c => (
                <span key={c} className="badge badge-success" style={{ fontSize: 10 }}>{c}</span>
              ))}
              {region.compliance.length > 2 && (
                <span className="badge" style={{ fontSize: 10, background: 'rgba(99,102,241,0.1)', color: 'var(--accent-secondary)' }}>
                  +{region.compliance.length - 2}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
