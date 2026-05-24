# 🚨 PagerQuest

<p align="center"><strong>Gamified AI incident response simulator powered by Xiaomi MiMo V2.5 Pro</strong></p>

<p align="center">Train SRE and developer incident response skills through MiMo-generated outages, AI judging, postmortem drafting, and mentor coaching.</p>

<p align="center">
  <img src="https://img.shields.io/badge/NEXT.JS-14-black?style=flat-square&logo=next.js" />
  <img src="https://img.shields.io/badge/AI_ENGINE-Xiaomi_MiMo_V2.5_Pro-FF6900?style=flat-square" />
  <img src="https://img.shields.io/badge/WORKFLOW-Generate_Judge_Coach-00E5FF?style=flat-square" />
</p>

---

## Overview

**PagerQuest** is a gamified AI incident response simulator. It helps developers, SRE trainees, and engineering teams practice production outage handling without risking real systems.

The user selects an incident type such as **Outage**, **Latency**, **Security**, or **Database**. Xiaomi MiMo V2.5 Pro generates a realistic incident with alerts, logs, metrics, customer impact, and recent deploy context. The user writes a diagnosis and mitigation plan, then MiMo judges the response like a senior incident commander. MiMo can also provide coaching and generate a postmortem draft.

## Why this is MiMo-native

MiMo is the core reasoning engine behind PagerQuest:

```text
User level + incident type
        ↓
MiMo generates realistic incident context
        ↓
User submits diagnosis + mitigation plan
        ↓
MiMo judges response quality and risks
        ↓
XP/rank progression updates
        ↓
MiMo coaches user and drafts postmortem
```

This is not a simple chatbot. MiMo powers mission generation, incident evaluation, operational coaching, and postmortem writing.

## Core Features

- AI-generated incident scenarios
- Incident response drafting area
- MiMo incident commander review
- MiMo mentor coaching
- Postmortem draft generation
- XP, level, and rank progression
- Fallback demo mode if API key is not configured

## Tech Stack

- Next.js 14
- React
- TypeScript
- Tailwind CSS
- Xiaomi MiMo V2.5 Pro
- Server-Sent Events compatible API route

## Environment Variables

Create `.env.local`:

```env
MIMO_API_KEY=your-token-plan-key
MIMO_ENDPOINT=https://token-plan-sgp.xiaomimimo.com/v1
MIMO_MODEL=mimo-v2.5-pro
```

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Token Usage Estimate

A full PagerQuest loop can include:

- Incident generation: 1.5K–2.5K tokens
- Response judging: 1K–2K tokens
- Mentor coaching: 500–1K tokens
- Postmortem drafting: 800–1.5K tokens

Estimated full loop: **3.8K–7K tokens**.

Daily usage examples:

- 50 loops/day: ~190K–350K tokens
- 100 loops/day: ~380K–700K tokens
- 300 loops/day: ~1.1M–2.1M tokens

## Submission Summary

PagerQuest demonstrates Xiaomi MiMo as a practical reasoning engine for incident response training. It creates realistic production scenarios, evaluates user reasoning, teaches safer mitigation strategies, and generates postmortems. This makes MiMo visible, useful, and central to the product experience.
