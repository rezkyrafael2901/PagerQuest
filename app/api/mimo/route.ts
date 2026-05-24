import { NextRequest } from "next/server";

export const runtime = "edge";

type Body = { messages?: { role: string; content: string }[]; mode?: string };

const endpoint = process.env.MIMO_ENDPOINT || "https://token-plan-sgp.xiaomimimo.com/v1";
const model = process.env.MIMO_MODEL || "mimo-v2.5-pro";

export async function POST(req: NextRequest) {
  const apiKey = process.env.MIMO_API_KEY;
  const body = (await req.json()) as Body;

  if (!apiKey) {
    return new Response(JSON.stringify({ error: "MIMO_API_KEY not configured" }), {
      status: 500,
      headers: { "content-type": "application/json" },
    });
  }

  const upstream = await fetch(`${endpoint}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: body.messages || [],
      temperature: 0.7,
      stream: true,
    }),
  });

  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text();
    return new Response(text || "MiMo upstream error", { status: upstream.status || 500 });
  }

  return new Response(upstream.body, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}
