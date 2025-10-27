'use client';
import { motion } from 'framer-motion';
import {
  Bot, Zap, TicketCheck, Clock, Brain, FileCheck, ShieldCheck,
  ArrowUpRight, ArrowDownRight, Activity,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import {
  dashboardKPIs, incidentResolutionTrend, ticketVolumeTrend,
  agentPerformanceData, agentFleet, liveLogEntries,
} from '@/data/mockData';

const fadeIn = {
  hidden:  { opacity: 0, y: 12 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const kpiCards = [
  {
    label: 'Active Agents',
    value: `${dashboardKPIs.activeAgents.value}/${dashboardKPIs.activeAgents.total}`,
    change: dashboardKPIs.activeAgents.change,
    period: dashboardKPIs.activeAgents.period,
    icon: Bot, variant: 'accent', positive: true,
  },
  {
    label: 'Incident Resolution',
    value: dashboardKPIs.incidentResolution.value,
    change: dashboardKPIs.incidentResolution.change,
    period: dashboardKPIs.incidentResolution.period,
    icon: Zap, variant: 'success', positive: true,
    sublabel: `Target: ${dashboardKPIs.incidentResolution.target}`,
  },
  {
    label: 'L1/L2 Ticket Reduction',
    value: dashboardKPIs.ticketReduction.value,
    change: dashboardKPIs.ticketReduction.change,
    period: dashboardKPIs.ticketReduction.period,
    icon: TicketCheck, variant: 'sovereign', positive: true,
    sublabel: `Target: ${dashboardKPIs.ticketReduction.target}`,
  },
  {
    label: 'Avg Processing Time',
    value: dashboardKPIs.avgProcessingTime.value,
    change: dashboardKPIs.avgProcessingTime.change,
    period: dashboardKPIs.avgProcessingTime.period,
    icon: Clock, variant: 'warning', positive: true,
    sublabel: `Was: ${dashboardKPIs.avgProcessingTime.baseline}`,
  },
  {
    label: 'Autonomous Decisions',
    value: dashboardKPIs.autonomousDecisions.value,
    change: dashboardKPIs.autonomousDecisions.change,
    period: dashboardKPIs.autonomousDecisions.period,
    icon: Brain, variant: 'accent', positive: true,
    sublabel: `Target: ${dashboardKPIs.autonomousDecisions.target}`,
  },
  {
    label: 'Proposal Draft Speed',
    value: dashboardKPIs.proposalDraftTime.value,
    change: dashboardKPIs.proposalDraftTime.change,
    period: dashboardKPIs.proposalDraftTime.period,
    icon: FileCheck, variant: 'success', positive: true,
    sublabel: 'Reduction vs manual',
  },
  {
    label: 'Data Accuracy',
    value: dashboardKPIs.dataAccuracy.value,
    change: dashboardKPIs.dataAccuracy.change,
    period: dashboardKPIs.dataAccuracy.period,
    icon: ShieldCheck, variant: 'sovereign', positive: true,
  },
  {
    label: 'Sovereign Compliance',
    value: dashboardKPIs.sovereignCompliance.value,
    change: dashboardKPIs.sovereignCompliance.change,
    period: dashboardKPIs.sovereignCompliance.period,
    icon: ShieldCheck, variant: 'success', positive: true,
  },
];

const CHART_LABEL  = { fill: '#8e8e93', fontSize: 11 };
const GRID_STROKE  = 'rgba(0,0,0,0.05)';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(255,255,255,0.96)',
      border: '1px solid rgba(0,0,0,0.08)',
      borderRadius: 10,
      padding: '10px 14px',
      fontSize: 12,
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    }}>
      <div style={{ color: '#1c1c1e', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: '#3c3c43cc', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          {p.name}: <strong style={{ color: '#1c1c1e' }}>{p.value}</strong>
        </div>
      ))}
    </div>
  );
};

const radarData = agentPerformanceData.map(a => ({
  agent:   a.name.substring(0, 8),
  accuracy: a.accuracy,
  speed:   Math.max(0, 100 - a.latency * 10),
}));

export default function DashboardPage() {
  return (
    <div>
      {/* KPI Grid */}
      <div className="page-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)' }}>
          {kpiCards.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                className={`card kpi-card ${kpi.variant}`}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
              >
                <div className={`kpi-icon ${kpi.variant}`}>
                  <Icon size={17} />
                </div>
                <div className="card-title" style={{ marginBottom: 5 }}>{kpi.label}</div>
                <div className="card-value">{kpi.value}</div>
                {kpi.sublabel && (
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                    {kpi.sublabel}
                  </div>
                )}
                <div className={`card-change ${kpi.positive ? 'positive' : 'negative'}`}>
                  {kpi.positive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                  {kpi.change} {kpi.period}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Charts Row */}
      <div className="page-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
          {/* Resolution Rate */}
          <motion.div className="card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <div className="card-header">
              <div className="card-title">End-to-End Resolution Rate</div>
              <span className="badge badge-success">Target: 75%</span>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incidentResolutionTrend}>
                  <defs>
                    <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#5856d6" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#5856d6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
                  <XAxis dataKey="month" tick={CHART_LABEL} axisLine={false} tickLine={false} />
                  <YAxis tick={CHART_LABEL} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone" dataKey="resolved"
                    stroke="#5856d6" fill="url(#resGrad)"
                    strokeWidth={2} name="Resolution %"
                    dot={{ fill: '#5856d6', r: 3, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Ticket Volume */}
          <motion.div className="card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.52 }}>
            <div className="card-header">
              <div className="card-title">Ticket Volume Breakdown</div>
              <span className="badge badge-neutral">L1/L2 Reducing</span>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ticketVolumeTrend} barCategoryGap="28%">
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
                  <XAxis dataKey="month" tick={CHART_LABEL} axisLine={false} tickLine={false} />
                  <YAxis tick={CHART_LABEL} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="l1"        fill="#ff3b30" name="Level 1"   radius={[3,3,0,0]} />
                  <Bar dataKey="l2"        fill="#ff9f0a" name="Level 2"   radius={[3,3,0,0]} />
                  <Bar dataKey="l3"        fill="#007aff" name="Level 3"   radius={[3,3,0,0]} />
                  <Bar dataKey="automated" fill="#34c759" name="Automated" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Radar + Live Feed */}
      <div className="page-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
          {/* Radar */}
          <motion.div className="card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <div className="card-header">
              <div className="card-title">Agent Performance Radar</div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(0,0,0,0.07)" />
                  <PolarAngleAxis dataKey="agent" tick={{ fill: '#8e8e93', fontSize: 10 }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar name="Accuracy" dataKey="accuracy" stroke="#5856d6" fill="#5856d6" fillOpacity={0.1} />
                  <Radar name="Speed"    dataKey="speed"    stroke="#32ade6" fill="#32ade6" fillOpacity={0.08} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Live Feed */}
          <motion.div className="card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.68 }}>
            <div className="card-header">
              <div className="card-title">Live Agent Feed</div>
              <div className="flex-gap-sm">
                <Activity size={13} style={{ color: 'var(--color-success)' }} />
                <span style={{ fontSize: 11, color: '#1d8a41', fontWeight: 600 }}>LIVE</span>
              </div>
            </div>
            <div className="console-log" style={{ maxHeight: 256 }}>
              {liveLogEntries.slice(0, 10).map((entry, i) => (
                <div key={i} className="log-entry">
                  <span className="log-time">{entry.time}</span>
                  <span className={`log-level ${entry.level}`}>{entry.level.toUpperCase()}</span>
                  <span className="log-message">
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>[{entry.agent}]</span>{' '}
                    {entry.message}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Agent Fleet Table */}
      <motion.div className="page-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.76 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="card-header" style={{ padding: 'var(--space-md) var(--space-lg)', borderBottom: '1px solid var(--glass-border)', marginBottom: 0 }}>
            <div className="card-title">Agent Fleet Status</div>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              {agentFleet.filter(a => a.status === 'active').length} active · {agentFleet.length} total
            </span>
          </div>
          <div className="table-container" style={{ borderRadius: 0, border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Region</th>
                  <th>Tasks</th>
                  <th>Latency</th>
                  <th>Uptime</th>
                  <th>Deviations</th>
                </tr>
              </thead>
              <tbody>
                {agentFleet.map(agent => (
                  <tr key={agent.id}>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{agent.name}</td>
                    <td style={{ color: 'var(--text-tertiary)' }}>{agent.type}</td>
                    <td>
                      <span className="flex-gap-sm">
                        <span className={`status-dot ${agent.status === 'active' ? 'active' : agent.status === 'warning' ? 'warning' : 'idle'}`} />
                        <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{agent.status}</span>
                      </span>
                    </td>
                    <td><span className="badge badge-sovereign">{agent.sovereignRegion}</span></td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.tasksCompleted.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.avgLatency}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{agent.uptime}</td>
                    <td>
                      {agent.deviations === 0
                        ? <span className="badge badge-success">0</span>
                        : <span className="badge badge-warning">{agent.deviations}</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
