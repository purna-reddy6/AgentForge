'use client';
import { motion } from 'framer-motion';
import {
  Database, FileText, Search, Cpu, Clock, CheckCircle,
  ArrowRight, RefreshCw, BarChart3, Layers,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { ragPipelineData } from '@/data/mockData';

const fadeIn = (i) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.08, duration: 0.4 },
});

const sourceChartData = ragPipelineData.sources.map(s => ({
  name: s.name.length > 14 ? s.name.substring(0, 14) + '…' : s.name,
  count: s.count,
}));

const pieData = ragPipelineData.sources.map(s => ({ name: s.name, value: s.count }));
const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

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
          {p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </div>
      ))}
    </div>
  );
};

const pipelineStages = [
  { icon: FileText, label: 'Document\nIngestion', desc: '24.5K docs', color: 'var(--accent-primary)' },
  { icon: Layers, label: 'Chunking &\nEmbedding', desc: '128-dim vectors', color: 'var(--sovereign-primary)' },
  { icon: Database, label: 'Vector\nStore', desc: '2.4 GB index', color: 'var(--color-success)' },
  { icon: Search, label: 'Semantic\nRetrieval', desc: 'Top-K=5', color: 'var(--color-info)' },
  { icon: Cpu, label: 'LLM\nGeneration', desc: 'Mistral-7B', color: 'var(--accent-secondary)' },
  { icon: CheckCircle, label: 'Response\nDelivery', desc: '94.5% accuracy', color: 'var(--color-success)' },
];

export default function RAGPipelinePage() {
  return (
    <div>
      <div className="page-title-block">
        <h2>RAG Pipeline</h2>
        <p>Retrieval-Augmented Generation system — document ingestion, vector store management, and query analytics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Documents Ingested', value: ragPipelineData.documentsIngested.toLocaleString(), icon: FileText, variant: 'accent' },
          { label: 'Vector Store Size', value: ragPipelineData.vectorStoreSize, icon: Database, variant: 'sovereign' },
          { label: 'Query Accuracy', value: ragPipelineData.queryAccuracy, icon: CheckCircle, variant: 'success' },
          { label: 'Avg Query Latency', value: ragPipelineData.avgQueryLatency, icon: Clock, variant: 'warning' },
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

      {/* Pipeline Flow Visualization */}
      <motion.div className="card page-section" {...fadeIn(4)}>
        <div className="card-header">
          <div className="card-title">Pipeline Architecture</div>
          <span className="badge badge-success">
            <span className="status-dot active" style={{ width: 6, height: 6 }} /> All Stages Operational
          </span>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 'var(--space-xl) var(--space-md)',
          background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)',
          overflowX: 'auto', gap: 0,
        }}>
          {pipelineStages.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <motion.div
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    minWidth: 110, cursor: 'default',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                >
                  <div style={{
                    width: 56, height: 56, borderRadius: '14px',
                    background: `${stage.color}15`,
                    border: `2px solid ${stage.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: stage.color, marginBottom: 8,
                  }}>
                    <Icon size={24} />
                  </div>
                  <div style={{
                    fontSize: 11, fontWeight: 600, color: 'var(--text-primary)',
                    textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.3,
                  }}>
                    {stage.label}
                  </div>
                  <div style={{
                    fontSize: 10, color: 'var(--text-muted)', marginTop: 3,
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {stage.desc}
                  </div>
                </motion.div>
                {i < pipelineStages.length - 1 && (
                  <motion.div
                    style={{ color: 'var(--text-muted)', margin: '0 -2px', marginBottom: 24 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 + i * 0.12 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: 20, height: 2, background: 'var(--glass-border)' }} />
                      <ArrowRight size={12} />
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-xl)' }}>
        {/* Source Distribution Bar */}
        <motion.div className="card" {...fadeIn(5)}>
          <div className="card-header">
            <div className="card-title">Document Sources</div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,128,255,0.08)" />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={120} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} name="Documents" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Source Pie */}
        <motion.div className="card" {...fadeIn(6)}>
          <div className="card-header">
            <div className="card-title">Source Composition</div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" stroke="none">
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center', marginTop: 'var(--space-sm)' }}>
            {pieData.map((d, i) => (
              <div key={i} className="flex-gap-sm" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i], display: 'inline-block' }} />
                {d.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Queries Table */}
      <motion.div className="card" {...fadeIn(7)}>
        <div className="card-header">
          <div className="card-title">Recent Queries</div>
          <button className="btn btn-sm btn-secondary"><RefreshCw size={12} /> Refresh</button>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Query</th>
                <th>Confidence</th>
                <th>Latency</th>
                <th>Source</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ragPipelineData.recentQueries.map((q, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500, maxWidth: 300 }}>
                    <div className="truncate">{q.query}</div>
                  </td>
                  <td>
                    <div className="flex-gap-sm">
                      <div className="progress-bar" style={{ width: 60, height: 4 }}>
                        <div className="progress-fill" style={{
                          width: `${q.confidence * 100}%`,
                          background: q.confidence >= 0.9
                            ? 'var(--color-success)'
                            : q.confidence >= 0.85
                              ? 'var(--color-warning)'
                              : 'var(--color-danger)',
                        }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                        {(q.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{q.latency}</td>
                  <td><span className="badge badge-sovereign">{q.source}</span></td>
                  <td><span className="badge badge-success">Resolved</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Knowledge Base Sources */}
      <motion.div className="card" style={{ marginTop: 'var(--space-xl)' }} {...fadeIn(8)}>
        <div className="card-header">
          <div className="card-title">Knowledge Base Sources</div>
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
            Index Freshness: <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>{ragPipelineData.indexFreshness}</span>
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-md)' }}>
          {ragPipelineData.sources.map((source, i) => (
            <div key={i} style={{
              padding: 'var(--space-md)', background: 'var(--bg-primary)',
              borderRadius: 'var(--radius-md)', textAlign: 'center',
              border: '1px solid var(--glass-border)',
            }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                {source.count.toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>{source.name}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Updated: {source.lastUpdated}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
