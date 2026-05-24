export type MissionType = "Outage" | "Latency" | "Security" | "Database";

export const missionTypes: { name: MissionType; icon: string; blurb: string }[] = [
  { name: "Outage", icon: "🚨", blurb: "Triage a production outage and restore service." },
  { name: "Latency", icon: "🐢", blurb: "Find why p95 latency is burning the SLO." },
  { name: "Security", icon: "🛡️", blurb: "Handle suspicious traffic and protect users." },
  { name: "Database", icon: "🗄️", blurb: "Diagnose locks, replication lag, or query regressions." },
];

export const ranks = ["Trainee", "On-Call Ready", "Incident Lead", "SRE Captain", "Reliability Sage"];

export function rankForXp(xp: number) {
  if (xp >= 2200) return ranks[4];
  if (xp >= 1200) return ranks[3];
  if (xp >= 550) return ranks[2];
  if (xp >= 180) return ranks[1];
  return ranks[0];
}

export function fallbackIncident(type: MissionType, level: number) {
  const common = `## ${type} Incident: Checkout API Fire Drill\n\n**Severity:** SEV-${level > 8 ? "1" : level > 3 ? "2" : "3"}\n**Alert:** Customer checkout failures increased from 0.3% to 8.7% in 12 minutes.\n**Metrics:** p95 latency 240ms → 3.8s, error rate 500s spiking, CPU stable, DB connections near max.\n**Recent change:** A payment retry patch shipped 18 minutes before the alert.\n\n### Logs\n\`\`\`text\nERROR checkout-service PaymentTimeout order_id=... retry=5 elapsed=29s\nWARN db pool exhausted active=98 idle=0 waiters=147\nINFO deploy sha=7fa91 retry-policy-v2 enabled=true\n\`\`\`\n\n### Your task\n1. Identify the most likely root cause.\n2. Propose immediate mitigation.\n3. List 2 signals you would check next.\n4. Write one customer-safe status update.`;
  return common;
}

export function fallbackReview() {
  return `## Incident Commander Review\n\n**Score:** 84/100\n\n**What you handled well**\n- You connected the retry-policy deploy to DB pool exhaustion.\n- You prioritized mitigation before perfect root-cause certainty.\n- You included customer communication.\n\n**Missing or risky areas**\n- Add a rollback/feature-flag disable step with owner and time box.\n- Verify whether retries are amplifying downstream payment latency.\n- Include a clear incident commander and comms channel.\n\n**Improved mitigation plan**\nDisable retry-policy-v2 via flag, cap retry concurrency, scale checkout workers only after DB pool pressure drops, and monitor checkout error rate, DB waiters, and payment timeout rate for 15 minutes.\n\n**Next lesson**\nDuring incidents, treat retries as potential load multipliers. Always ask: “Is our recovery mechanism making the outage worse?”`;
}

export function fallbackPostmortem() {
  return `# Postmortem Draft\n\n## Summary\nCheckout errors increased after retry-policy-v2 caused retry amplification and exhausted database connection pools.\n\n## Impact\nSome users experienced failed or delayed checkout attempts for approximately 18 minutes.\n\n## Root Cause\nThe new retry policy retried payment timeouts too aggressively, creating additional checkout requests and database pressure.\n\n## What Went Well\n- Alert fired quickly.\n- Mitigation was available through a feature flag.\n- Customer-facing update was prepared early.\n\n## Action Items\n1. Add retry budget limits and jitter.\n2. Load test retry policies against downstream timeout scenarios.\n3. Add dashboard panel for retry amplification ratio.`;
}
