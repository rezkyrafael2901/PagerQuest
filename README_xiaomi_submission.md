# PagerQuest — Xiaomi MiMo Submission

## Project Overview

**PagerQuest** is a gamified AI incident response simulator powered by Xiaomi MiMo V2.5 Pro. It helps developers and SRE trainees practice production outage response through realistic AI-generated incidents, response judging, mentor coaching, and postmortem drafting.

## Why this project fits Xiaomi MiMo

PagerQuest uses MiMo as the central reasoning engine, not a cosmetic chatbot. MiMo powers:

1. **Incident generation** — creates realistic outages with logs, metrics, severity, impact, and recent deploy context.
2. **Response judging** — evaluates the user's diagnosis and mitigation plan like a senior incident commander.
3. **Mentor coaching** — gives operational advice on triage, rollback, communication, and reliability thinking.
4. **Postmortem drafting** — turns the scenario and user response into a structured incident report.

## Core Workflow

```text
User selects incident type
        ↓
PagerQuest sends user level + incident context to MiMo
        ↓
MiMo generates a realistic incident scenario
        ↓
User submits diagnosis + mitigation + customer update
        ↓
MiMo judges the response and highlights risks
        ↓
App updates XP, level, and rank
        ↓
MiMo provides coaching and postmortem draft
```

## Problem Solved

Incident response is hard to practice safely. Real outages are stressful, expensive, and unpredictable. Junior engineers often do not get enough chances to practice diagnosis, mitigation, communication, and postmortem writing.

PagerQuest creates a safe AI training environment where engineers can repeatedly practice incident response and get instant expert-style feedback.

## Token Usage Estimate

A full PagerQuest loop can include:

- Incident generation: 1.5K–2.5K tokens
- Response judging: 1K–2K tokens
- Mentor coaching: 500–1K tokens
- Postmortem drafting: 800–1.5K tokens

Estimated full loop: **3.8K–7K tokens**.

Daily usage scenarios:

- 50 loops/day: ~190K–350K tokens
- 100 loops/day: ~380K–700K tokens
- 300 loops/day: ~1.1M–2.1M tokens

## What makes it unique

Most AI coding tools focus on generating code. PagerQuest focuses on operational reasoning: understanding alerts, reading logs, diagnosing root cause, reducing blast radius, communicating with users, and writing postmortems.

This makes MiMo useful as an active incident commander and reliability mentor.

## Submission Summary

PagerQuest demonstrates Xiaomi MiMo as an AI reasoning system for developer operations training. The core product loop is: generate incident → user responds → MiMo judges → MiMo coaches → postmortem draft → level up.
