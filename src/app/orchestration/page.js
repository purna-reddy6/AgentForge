'use client';
import { motion } from 'framer-motion';
import {
  GitBranch, CheckCircle, Loader, Clock, User, Bot,
  ArrowRight, Play, Pause, RotateCcw,
} from 'lucide-react';
import { orchestrationWorkflows } from '@/data/mockData';

const stepStatusConfig = {
  completed: { color: 'var(--color-success)', icon: CheckCircle, bg: 'var(--color-success-bg)' },
  running: { color: 'var(--accent-secondary)', icon: Loader, bg: 'rgba(99,102,241,0.1)' },
  pending: { color: 'var(--text-muted)', icon: Clock, bg: 'rgba(71,85,105,0.1)' },
};

const workflowStatusBadge = {
  active: { className: 'badge-info', label: 'Active' },
  completed: { className: 'badge-success', label: 'Completed' },
  paused: { className: 'badge-warning', label: 'Paused' },
};

function WorkflowCard({ workflow, index }) {
  const badge = workflowStatusBadge[workflow.status] || workflowStatusBadge.active;
  const completedSteps = workflow.steps.filter(s => s.status === 'completed').length;
  const progress = (completedSteps / workflow.steps.length) * 100;

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
            {workflow.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            {workflow.id}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <span className={`badge ${badge.className}`}>{badge.label}</span>
          {workflow.status === 'active' && (
            <button className="btn btn-sm btn-danger" style={{ padding: '4px 10px' }}>
              <Pause size={12} /> Pause
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 'var(--space-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
            {completedSteps}/{workflow.steps.length} steps complete
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 0,
        padding: 'var(--space-md)', background: 'var(--bg-primary)',
        borderRadius: 'var(--radius-md)', overflowX: 'auto',
      }}>
        {workflow.steps.map((step, i) => {
          const cfg = stepStatusConfig[step.status];
          const StepIcon = step.requiresHuman ? User : Bot;
          const StatusIcon = cfg.icon;

          return (
            <div key={step.id} style={{ display: 'flex', alignItems: 'center' }}>
              {/* Step Node */}
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                minWidth: 120, position: 'relative',
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: cfg.bg, border: `2px solid ${cfg.color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: cfg.color, position: 'relative',
                  boxShadow: step.status === 'running' ? `0 0 16px ${cfg.color}44` : 'none',
                }}>
                  <StepIcon size={20} />
                  <div style={{
                    position: 'absolute', bottom: -4, right: -4,
                    width: 18, height: 18, borderRadius: '50%',
                    background: 'var(--bg-primary)', border: `1.5px solid ${cfg.color}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <StatusIcon size={10} style={{
                      color: cfg.color,
                      animation: step.status === 'running' ? 'spin 2s linear infinite' : 'none',
                    }} />
                  </div>
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 500, color: cfg.color,
                  marginTop: 8, textAlign: 'center', lineHeight: 1.3,
                }}>
                  {step.name}
                </div>
                {step.agent && (
                  <div style={{
                    fontSize: 9, color: 'var(--text-muted)',
                    marginTop: 2, fontFamily: 'var(--font-mono)',
                  }}>
                    {step.agent}
                  </div>
                )}
                {step.requiresHuman && (
                  <div style={{
                    fontSize: 9, color: 'var(--color-warning)',
                    fontWeight: 600, marginTop: 2,
                  }}>
                    HUMAN GATE
                  </div>
                )}
              </div>

              {/* Arrow connector */}
              {i < workflow.steps.length - 1 && (
                <div style={{
                  display: 'flex', alignItems: 'center',
                  color: step.status === 'completed' ? 'var(--color-success)' : 'var(--text-muted)',
                  margin: '0 -4px', marginBottom: 24,
                }}>
                  <div style={{
                    width: 24, height: 2,
                    background: step.status === 'completed'
                      ? 'var(--color-success)'
                      : 'var(--glass-border)',
                  }} />
                  <ArrowRight size={14} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Metadata */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: 'var(--space-lg)', paddingTop: 'var(--space-md)',
        borderTop: '1px solid var(--glass-border)',
      }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          Started: {new Date(workflow.startedAt).toLocaleTimeString()}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          ETA: {new Date(workflow.estimatedCompletion).toLocaleTimeString()}
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <button className="btn btn-sm btn-secondary"><RotateCcw size={12} /> Restart</button>
          <button className="btn btn-sm btn-primary"><Play size={12} /> Details</button>
        </div>
      </div>
    </motion.div>
  );
}

export default function OrchestrationPage() {
  return (
    <div>
      <div className="page-title-block">
        <h2>Orchestration Canvas</h2>
        <p>Multi-agent workflow pipelines with approval gates and real-time execution tracking.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
        {[
          { label: 'Active Workflows', value: orchestrationWorkflows.filter(w => w.status === 'active').length, variant: 'accent' },
          { label: 'Completed Today', value: orchestrationWorkflows.filter(w => w.status === 'completed').length, variant: 'success' },
          { label: 'Human Gates Pending', value: 1, variant: 'warning' },
          { label: 'Avg Pipeline Duration', value: '25 min', variant: 'sovereign' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            className={`card kpi-card ${item.variant}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="card-title" style={{ marginBottom: 8 }}>{item.label}</div>
            <div className="card-value">{item.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Workflow Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {orchestrationWorkflows.map((wf, i) => (
          <WorkflowCard key={wf.id} workflow={wf} index={i} />
        ))}
      </div>
    </div>
  );
}
