"use client";

import { useMemo, useState } from "react";
import { MissionType, fallbackIncident, fallbackPostmortem, fallbackReview, missionTypes, rankForXp } from "@/lib/game";

const starterLogs = `WARN api-gateway request latency jumped 18x on /checkout\nERROR checkout timeout waiting for payment service\nINFO deploy sha=7fa91 retry-policy-v2 enabled=true\nWARN db pool waiters=147 active=98 idle=0`;

export default function Page() {
  const [xp, setXp] = useState(120);
  const [level, setLevel] = useState(3);
  const [selected, setSelected] = useState<MissionType>("Outage");
  const [incident, setIncident] = useState<string>("");
  const [review, setReview] = useState<string>("");
  const [postmortem, setPostmortem] = useState<string>("");
  const [answer, setAnswer] = useState("");
  const [mentor, setMentor] = useState("Ask me for a diagnosis strategy, rollback plan, or customer update draft.");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const rank = useMemo(() => rankForXp(xp), [xp]);

  async function callMiMo(kind: string, prompt: string) {
    try {
      const res = await fetch("/api/mimo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode: kind, messages: [{ role: "user", content: prompt }] }),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(text);
      return text || "";
    } catch {
      return "";
    }
  }

  async function generate() {
    setLoading(true);
    const prompt = `PagerQuest mission for a ${rank} engineer. Create a ${selected} incident with metrics, logs, customer impact, and a clear task list. User level ${level}.`; 
    const text = await callMiMo("mission", prompt);
    setIncident(text || fallbackIncident(selected, level));
    setReview("");
    setPostmortem("");
    setStep(1);
    setLoading(false);
  }

  async function judge() {
    setLoading(true);
    const prompt = `Review this incident response answer like a strict but helpful incident commander. Incident:\n${incident}\n\nAnswer:\n${answer}`;
    const text = await callMiMo("judge", prompt);
    const output = text || fallbackReview();
    setReview(output);
    setXp((x) => x + 95);
    setLevel((l) => l + 1);
    setStep(2);
    setLoading(false);
  }

  async function coach() {
    setLoading(true);
    const prompt = `Give a short coaching tip for PagerQuest incident response. Focus on diagnosis, mitigation, and communication.`;
    const text = await callMiMo("coach", prompt);
    setMentor(text || "First stabilize the blast radius, then prove or disprove the deploy with one high-signal metric and one rollback-safe action.");
    setPostmortem(fallbackPostmortem());
    setStep(3);
    setLoading(false);
  }

  const stepTitles = ["Ready", "Incident Generated", "Reviewed", "Coached"];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-2 border-b border-slate-800 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-3xl font-black tracking-tight text-cyan-300">PagerQuest</div>
            <p className="max-w-2xl text-sm text-slate-400">Gamified AI incident response simulator powered by Xiaomi MiMo V2.5 Pro.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-sm">
            <Stat label="XP" value={xp} />
            <Stat label="Level" value={level} />
            <Stat label="Rank" value={rank} />
          </div>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {missionTypes.map((m) => (
            <button
              key={m.name}
              onClick={() => setSelected(m.name)}
              className={`rounded-2xl border p-4 text-left transition ${selected === m.name ? "border-cyan-400 bg-cyan-400/10" : "border-slate-800 bg-slate-900 hover:border-slate-700"}`}
            >
              <div className="text-2xl">{m.icon}</div>
              <div className="mt-2 font-bold">{m.name}</div>
              <div className="mt-1 text-xs text-slate-400">{m.blurb}</div>
            </button>
          ))}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <Panel title="Live Incident">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-cyan-300">{stepTitles[step]}</div>
            <pre className="min-h-[320px] whitespace-pre-wrap rounded-2xl bg-slate-900 p-4 text-sm text-slate-200">{incident || starterLogs}</pre>
            <button onClick={generate} disabled={loading} className="mt-4 rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50">Generate MiMo Incident</button>
          </Panel>

          <Panel title="Response Draft">
            <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} className="min-h-[320px] w-full rounded-2xl border border-slate-800 bg-slate-950 p-4 text-sm outline-none placeholder:text-slate-500" placeholder="Write your diagnosis, mitigation plan, and customer-safe status update..." />
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={judge} disabled={loading || !incident} className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50">Judge with MiMo</button>
              <button onClick={coach} disabled={loading} className="rounded-xl border border-slate-700 px-4 py-2 font-semibold">Ask MiMo for coaching</button>
            </div>
          </Panel>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <Panel title="Incident Commander Review"><pre className="whitespace-pre-wrap text-sm text-slate-200">{review || fallbackReview()}</pre></Panel>
          <Panel title="Postmortem Draft"><pre className="whitespace-pre-wrap text-sm text-slate-200">{postmortem || fallbackPostmortem()}</pre></Panel>
          <Panel title="MiMo Mentor"><pre className="whitespace-pre-wrap text-sm text-slate-200">{mentor}</pre></Panel>
        </section>
      </div>
    </main>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl shadow-cyan-950/10"><div className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-slate-400">{title}</div>{children}</div>;
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3"><div className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</div><div className="mt-1 text-lg font-black text-cyan-300">{value}</div></div>;
}
