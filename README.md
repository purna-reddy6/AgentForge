# SAO — AgentForge

**Live demo:** https://AgentForge-phi.vercel.app — _Demo: dashboard runs on bundled sample data._

> Enterprise-grade AI Agent Management Platform with Trusted Control Plane, Behavioral Security, and Sovereign Infrastructure Governance.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

## Overview

SAO is a production-grade dashboard and orchestration platform for managing enterprise Agentic AI systems. Unlike passive GenAI interfaces, SAO manages autonomous agents with write access to enterprise systems — featuring identity governance, behavioral security boundaries, kill switches, and sovereign infrastructure compliance.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Trusted Control Plane                  │
├──────────┬──────────┬──────────┬──────────┬─────────────┤
│ Identity │ Behavior │   Kill   │  Audit   │  Sovereign  │
│ & Intent │ Security │ Switches │  Trail   │ Compliance  │
├──────────┴──────────┴──────────┴──────────┴─────────────┤
│              Agent Cognition Layer (LLM)                 │
├─────────────────────────────────────────────────────────┤
│           Sovereign-Ready Infrastructure                 │
│      On-Premise │ Azure Stack HCI │ Managed Cloud        │
└─────────────────────────────────────────────────────────┘
```

## Features

| Module | Description |
|--------|-------------|
| **Command Dashboard** | Real-time fleet overview with KPIs, resolution trends, ticket volume, agent performance radar, and live feed |
| **Agent Registry** | CRUD for AI agents with identity management, least-privilege access scopes, and behavioral constraints |
| **Orchestration Canvas** | Visual multi-agent workflow pipelines with approval gates and human checkpoints |
| **Mission Control** | Live execution monitoring with severity alerts, emergency kill switches, and deviation history |
| **RAG Pipeline** | Retrieval-Augmented Generation visualization — document sources, vector store metrics, query analytics |
| **FinOps & Governance** | Cost tracking per agent, token usage analytics, compliance audit trail (GDPR, SOC 2, NIS2, AI Act) |
| **Sovereign Infrastructure** | Deployment topology with data residency mapping and compliance certifications |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | JavaScript (ES2024) |
| Styling | Vanilla CSS — custom macOS-inspired design system |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Inter |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # production server
```

## Design

macOS light theme — frosted glass sidebar and header, layered white card surfaces, SF-style typography, and pastel gradient accent cards.

## License

MIT
