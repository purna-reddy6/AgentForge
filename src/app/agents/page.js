'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot, Shield, Eye, EyeOff, Fingerprint, Key, AlertTriangle,
  CheckCircle, XCircle, ChevronDown, ChevronUp, Cpu, Zap,
} from 'lucide-react';
import { agentFleet } from '@/data/mockData';

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.4 },
  }),
};

function AgentCard({ agent, index }) {
  const [expanded, setExpanded] = useState(false);
  const statusColor = agent.status === 'active' ? 'var(--color-success)'
    : agent.status === 'warning' ? 'var(--color-warning)' : 'var(--text-muted)';

  return (
    <motion.div
      className="card"
      custom={index}
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      style={{ cursor: 'pointer', overflow: 'hidden' }}
      onClick={() => setExpanded(!expanded)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
          <div style={{
            width: 44, height: 44, borderRadius: 'var(--radius-md)',
            background: `linear-gradient(135deg, ${statusColor}22, ${statusColor}08)`,
            border: `1px solid ${statusColor}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: statusColor,
          }}>
            <Bot size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>{agent.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{agent.type}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <span className="status-dot" style={{ background: statusColor, boxShadow: `0 0 8px ${statusColor}` }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: statusColor, textTransform: 'capitalize' }}>
            {agent.status}
          </span>
          {expanded ? <ChevronUp size={16} style={{ color: 'var(--text-tertiary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-tertiary)' }} />}
        </div>
      </div>

      {/* Quick stats row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-md)',
        marginTop: 'var(--space-lg)', padding: 'var(--space-md)',
        background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)',
      }}>
        {[
          { label: 'Tasks', value: agent.tasksCompleted.toLocaleString(), icon: Zap },
          { label: 'Latency', value: agent.avgLatency, icon: Cpu },
          { label: 'Uptime', value: agent.uptime, icon: CheckCircle },
          { label: 'Cost/Day', value: `$${agent.costPerDay}`, icon: Key },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="divider" />

            {/* Identity & Access */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <div className="flex-gap-sm" style={{ marginBottom: 'var(--space-sm)' }}>
                <Fingerprint size={14} style={{ color: 'var(--accent-secondary)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>IDENTITY & ACCESS</span>
              </div>
              <div style={{
                background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)', fontFamily: 'var(--font-mono)', fontSize: 11,
              }}>
                <div style={{ color: 'var(--text-tertiary)', marginBottom: 4 }}>Identity:</div>
                <div style={{ color: 'var(--sovereign-secondary)', marginBottom: 'var(--space-sm)' }}>{agent.identity}</div>
                <div style={{ color: 'var(--text-tertiary)', marginBottom: 4 }}>Access Scope:</div>
                <div style={{ color: 'var(--text-secondary)' }}>{agent.accessScope}</div>
              </div>
            </div>

            {/* Approved Goals */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <div className="flex-gap-sm" style={{ marginBottom: 'var(--space-sm)' }}>
                <CheckCircle size={14} style={{ color: 'var(--color-success)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>APPROVED GOALS</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {agent.approvedGoals.map((goal, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
                    padding: '6px 12px', background: 'var(--color-success-bg)',
                    borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-secondary)',
                  }}>
                    <CheckCircle size={12} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    {goal}
                  </div>
                ))}
              </div>
            </div>

            {/* Behavioral Constraints */}
            <div style={{ marginBottom: 'var(--space-md)' }}>
              <div className="flex-gap-sm" style={{ marginBottom: 'var(--space-sm)' }}>
                <Shield size={14} style={{ color: 'var(--color-warning)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>BEHAVIORAL CONSTRAINTS</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {agent.behavioralConstraints.map((c, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
                    padding: '6px 12px', background: 'var(--color-warning-bg)',
                    borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-secondary)',
                  }}>
                    <AlertTriangle size={12} style={{ color: 'var(--color-warning)', flexShrink: 0 }} />
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* Metadata Footer */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginTop: 'var(--space-md)',
            }}>
              <span className="badge badge-sovereign">{agent.sovereignRegion}</span>
              <span className="badge badge-info">{agent.model}</span>
              <span className="badge" style={{
                background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-secondary)',
              }}>
                {(agent.tokensUsed / 1e6).toFixed(1)}M tokens
              </span>
              {agent.killSwitchEnabled && (
                <span className="badge badge-danger">
                  <XCircle size={10} /> Kill Switch ON
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AgentsPage() {
  return (
    <div>
      <div className="page-title-block">
        <h2>Agent Registry</h2>
        <p>Manage AI agent identities, access scopes, behavioral constraints, and kill switches.</p>
      </div>

      <div style={{
        display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', flexWrap: 'wrap',
      }}>
        <div className="flex-gap-sm" style={{
          background: 'var(--color-success-bg)', padding: '6px 14px',
          borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 600, color: 'var(--color-success)',
        }}>
          <span className="status-dot active" />
          {agentFleet.filter(a => a.status === 'active').length} Active
        </div>
        <div className="flex-gap-sm" style={{
          background: 'var(--color-warning-bg)', padding: '6px 14px',
          borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 600, color: 'var(--color-warning)',
        }}>
          <span className="status-dot warning" />
          {agentFleet.filter(a => a.status === 'warning').length} Warning
        </div>
        <div className="flex-gap-sm" style={{
          background: 'rgba(71, 85, 105, 0.15)', padding: '6px 14px',
          borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)',
        }}>
          <span className="status-dot idle" />
          {agentFleet.filter(a => a.status === 'idle').length} Idle
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-lg)' }}>
        {agentFleet.map((agent, i) => (
          <AgentCard key={agent.id} agent={agent} index={i} />
        ))}
      </div>
    </div>
  );
}
