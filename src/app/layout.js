'use client';
import { useState } from 'react';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { usePathname } from 'next/navigation';

const pageTitles = {
  '/': { title: 'Command Dashboard', subtitle: 'AgentForge — Real-time Fleet Overview' },
  '/agents': { title: 'Agent Registry', subtitle: 'Identity & Access Management for AI Agents' },
  '/orchestration': { title: 'Orchestration Canvas', subtitle: 'Multi-Agent Workflow Pipelines' },
  '/mission-control': { title: 'Mission Control', subtitle: 'Live Agent Execution Monitor' },
  '/rag-pipeline': { title: 'RAG Pipeline', subtitle: 'Retrieval-Augmented Generation System' },
  '/finops': { title: 'FinOps & Governance', subtitle: 'Cost Tracking & Compliance Audit' },
  '/infrastructure': { title: 'Sovereign Infrastructure', subtitle: 'Data Residency & Deployment Topology' },
};

export default function RootLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const pageInfo = pageTitles[pathname] || { title: 'SAO', subtitle: '' };

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="AgentForge — Enterprise AI Agent Management Platform with Trusted Control Plane, behavioral security, and sovereign infrastructure governance." />
        <title>SAO | AgentForge</title>
      </head>
      <body>
        <div className="app-layout">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          <Header
            title={pageInfo.title}
            subtitle={pageInfo.subtitle}
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
