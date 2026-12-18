export async function chatQuery(query, { topic, signal } = {}) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, topic }),
    redirect: "error",
    signal,
  });
  if (response.status === 429)
    throw new Error("Please wait a minute before asking another question.");
  if (
    !response.ok ||
    !response.headers.get("Content-Type")?.includes("application/json")
  )
    throw new Error("Chat unavailable");
  const result = await response.json();
  if (
    !["ai", "portfolio", "scope", "limit"].includes(result.kind) ||
    typeof result.answer !== "string" ||
    !Array.isArray(result.sources)
  )
    throw new Error("Invalid answer");
  return {
    ...result,
    sources: result.sources.filter(
      (s) =>
        typeof s?.name === "string" &&
        /^\/(?:#[a-z-]+|(?:projects|how-i-work)(?:\/[a-z0-9-]+)*)$/.test(
          s.href,
        ),
    ),
  };
}
