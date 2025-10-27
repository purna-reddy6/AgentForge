'use client';
import { motion } from 'framer-motion';
import {
  DollarSign, TrendingUp, TrendingDown, Minus, Shield,
  CheckCircle, AlertCircle, Clock, BarChart3, PieChart as PieIcon,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { finopsData } from '@/data/mockData';

const fadeIn = (i) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.08, duration: 0.4 },
});

const trendIcons = { up: TrendingUp, down: TrendingDown, stable: Minus };
const trendColors = { up: 'var(--color-danger)', down: 'var(--color-success)', stable: 'var(--text-tertiary)' };

const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const costPieData = finopsData.costByAgent.map(a => ({ name: a.name, value: a.cost }));

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: 12,
    }}>
      <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4 }}>{label || payload[0]?.name}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || 'var(--text-secondary)' }}>
          {p.name}: {typeof p.value === 'number' ? `$${p.value.toLocaleString()}` : p.value}
        </div>
      ))}
    </div>
  );
};

const statusConfig = {
  pass: { color: 'var(--color-success)', icon: CheckCircle, label: 'PASS' },
  review: { color: 'var(--color-warning)', icon: AlertCircle, label: 'IN REVIEW' },
  fail: { color: 'var(--color-danger)', icon: AlertCircle, label: 'FAIL' },
};

export default function FinOpsPage() {
  return (
    <div>
      <div className="page-title-block">
        <h2>FinOps & Governance</h2>
        <p>AI agent cost tracking, token budget management, and regulatory compliance audit trail.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Daily Cost', value: `$${finopsData.totalDailyCost}`, icon: DollarSign, variant: 'accent' },
          { label: 'Monthly Projected', value: `$${finopsData.monthlyProjected.toLocaleString()}`, icon: BarChart3, variant: 'warning' },
          { label: 'Token Budget Used', value: `${finopsData.tokenBudgetUsed}%`, icon: PieIcon, variant: 'sovereign' },
          { label: 'Compliance Score', value: '96%', icon: Shield, variant: 'success' },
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

      {/* Cost Charts Row */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-xl)' }}>
        {/* Monthly Trend */}
        <motion.div className="card" {...fadeIn(4)}>
          <div className="card-header">
            <div className="card-title">Monthly Cost Trend</div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={finopsData.costTrend}>
                <defs>
                  <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,128,255,0.08)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="cost" stroke="#f59e0b" fill="url(#costGrad)" strokeWidth={2.5} name="Total Cost" dot={{ fill: '#f59e0b', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Cost by Agent Pie */}
        <motion.div className="card" {...fadeIn(5)}>
          <div className="card-header">
            <div className="card-title">Cost Distribution by Agent</div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={costPieData} cx="50%" cy="50%" innerRadius={55} outerRadius={95} dataKey="value" stroke="none" paddingAngle={2}>
                  {costPieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center', marginTop: 'var(--space-sm)' }}>
            {costPieData.map((d, i) => (
              <div key={i} className="flex-gap-sm" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i], display: 'inline-block' }} />
                {d.name} (${d.value})
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Cost Breakdown Table */}
      <motion.div className="card" style={{ marginBottom: 'var(--space-xl)' }} {...fadeIn(6)}>
        <div className="card-header">
          <div className="card-title">Agent Cost Breakdown</div>
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Daily rates</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Daily Cost</th>
                <th>Tokens Used</th>
                <th>Cost/1K Tokens</th>
                <th>Trend</th>
                <th>Budget Impact</th>
              </tr>
            </thead>
            <tbody>
              {finopsData.costByAgent.map((agent, i) => {
                const TrendIcon = trendIcons[agent.trend];
                const costPer1k = ((agent.cost / agent.tokens) * 1000).toFixed(3);
                const budgetPct = ((agent.cost / finopsData.totalDailyCost) * 100).toFixed(1);
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{agent.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600 }}>
                      ${agent.cost.toFixed(2)}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      {(agent.tokens / 1e6).toFixed(1)}M
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                      ${costPer1k}
                    </td>
                    <td>
                      <div className="flex-gap-sm" style={{ color: trendColors[agent.trend] }}>
                        <TrendIcon size={14} />
                        <span style={{ fontSize: 12, textTransform: 'capitalize' }}>{agent.trend}</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex-gap-sm">
                        <div className="progress-bar" style={{ width: 80, height: 4 }}>
                          <div className="progress-fill" style={{ width: `${budgetPct}%` }} />
                        </div>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{budgetPct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Compliance Audit Trail */}
      <motion.div className="card" {...fadeIn(7)}>
        <div className="card-header">
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <Shield size={16} style={{ color: 'var(--color-success)' }} />
            Compliance Audit Trail
          </div>
          <span className="badge badge-success">5/6 Passing</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {finopsData.complianceAudit.map((audit, i) => {
            const cfg = statusConfig[audit.status];
            const StatusIcon = cfg.icon;
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px var(--space-md)', borderRadius: 'var(--radius-md)',
                background: 'var(--bg-primary)', border: '1px solid var(--glass-border)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <StatusIcon size={18} style={{ color: cfg.color }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{audit.check}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <Clock size={10} />
                      {new Date(audit.lastChecked).toLocaleString()}
                    </div>
                  </div>
                </div>
                <span className={`badge ${audit.status === 'pass' ? 'badge-success' : 'badge-warning'}`}>
                  {cfg.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
