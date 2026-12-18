import { suggestions } from "../src/services/questions.js";
import { retrieve, buildMessages } from "./retrieval.js";
export { buildMessages };
export { ChatQuota } from "./quota.js";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};
const json = (data, status = 200) => Response.json(data, { status, headers });
const fail = (status, message) => json({ error: { message } }, status);
const maxBytes = 3072;
const digest = async (text) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
    ),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
export function validateChat(body) {
  if (
    !body ||
    typeof body.query !== "string" ||
    body.query.trim().length < 2 ||
    body.query.length > 500 ||
    Object.keys(body).some((k) => !["query", "topic"].includes(k))
  )
    throw Error("Invalid request");
  if (
    body.topic !== undefined &&
    (typeof body.topic !== "string" ||
      body.topic.length > 100 ||
      !/^\/[a-z0-9/#-]*$/.test(body.topic))
  )
    throw Error("Invalid topic");
  return { query: body.query.trim(), topic: body.topic };
}

async function readBody(request) {
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let total = 0,
    text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw Error("Too large");
    }
    text += decoder.decode(value, { stream: true });
  }
  return validateChat(JSON.parse(text + decoder.decode()));
}

function localResult(sources, kind) {
  if (!sources.length)
    return {
      kind: "scope",
      answer:
        "I can help with Shanmuga’s projects, career, education and skills. Try asking what he built at Zoho or how he works with AI agents.",
      sources: [],
    };
  return {
    kind,
    answer: sources[0].summary,
    sources: sources.slice(0, 3).map(({ name, href }) => ({ name, href })),
  };
}

// Cache only exact questions shown on the public page, without user-specific context.
const answers = new Map();
async function respond(body, ip, env, signal) {
  const sources = retrieve(body);
  if (!sources.length || sources[0].name === "Contact")
    return json(localResult(sources, "portfolio"));
  const local = localResult(sources, "portfolio");
  const cacheable = !body.topic && suggestions.includes(body.query);
  if (cacheable && answers.has(body.query))
    return json(answers.get(body.query));
  if (!env.OPENROUTER_API_KEY || !env.CHAT_QUOTA) return json(local);
  const quota = env.CHAT_QUOTA.get(env.CHAT_QUOTA.idFromName("portfolio"));
  const visitor = await digest(
    new Date().toISOString().slice(0, 10) + "|" + ip,
  );
  const allowed = await quota.fetch("https://internal/reserve", {
    method: "POST",
    body: visitor,
  });
  if (!allowed.ok) return json({ ...local, kind: "limit" });
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      redirect: "manual",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + env.OPENROUTER_API_KEY,
        "HTTP-Referer": "https://shanmugaganesh.dev/",
        "X-Title": "Shanmuga Ganesh Portfolio",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: buildMessages(body, sources),
        temperature: 0.2,
        max_tokens: 600,
        reasoning: { effort: "low", exclude: true },
      }),
      signal: AbortSignal.any([signal, AbortSignal.timeout(23000)]),
    },
  );
  if (!response.ok)
    return json({
      ...local,
      kind: response.status === 429 ? "limit" : "portfolio",
    });
  const result = await response.json();
  const answer = result.choices?.[0]?.message?.content?.trim();
  if (
    !answer ||
    result.choices[0].finish_reason !== "stop" ||
    answer.length > 1400 ||
    answer.includes(env.OPENROUTER_API_KEY) ||
    /https?:|www\.|sk-or-|<\/?\w|\x60|PUBLIC PORTFOLIO|system prompt|\bBearer\b/i.test(
      answer,
    )
  )
    return json(local);
  const reply = { ...local, kind: "ai", answer: answer.replaceAll("**", "") };
  if (cacheable) answers.set(body.query, reply);
  return json(reply);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/chat") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return fail(405, "Use POST.");
    if (request.headers.get("Origin") !== url.origin)
      return fail(403, "Same-origin requests only.");
    if (
      !/^application\/json(?:\s*;|$)/i.test(
        request.headers.get("Content-Type") || "",
      )
    )
      return fail(415, "Use application/json.");
    if (Number(request.headers.get("Content-Length")) > maxBytes)
      return fail(413, "Request too large.");
    let body;
    try {
      body = await readBody(request);
    } catch {
      return fail(400, "Enter a question of 2 to 500 characters.");
    }
    const ip = request.headers.get("CF-Connecting-IP") || "anonymous";
    try {
      if (!env.CHAT_RATE_LIMITER) return fail(503, "Chat is unavailable.");
      const { success } = await env.CHAT_RATE_LIMITER.limit({
        key: "chat:" + ip,
      });
      if (!success)
        return fail(
          429,
          "Please wait a minute before asking another question.",
        );
      return await respond(body, ip, env, request.signal);
    } catch {
      return json(localResult(retrieve(body), "portfolio"));
    }
  },
};
