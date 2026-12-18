import test from "node:test";
import assert from "node:assert/strict";
import { chatQuery } from "../src/services/chatService.js";
test("client sends only a question and on-site topic and renders internal links", async (t) => {
  const signal = new AbortController().signal;
  const topic = "/projects/zoho";
  const query = "How did he do that?";
  const source = { name: "Zoho", href: topic };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, "/api/chat");
    assert.equal(init.headers.Authorization, undefined);
    assert.equal(init.signal, signal);
    assert.deepEqual(JSON.parse(init.body), { query, topic });
    return Response.json({
      kind: "ai",
      answer: "Example",
      sources: [
        source,
        ...[
          "//other.test",
          "javascript:alert(1)",
          "/../other",
          "https://other.test",
        ].map((href) => ({ href, name: "Unsafe" })),
      ],
    });
  });
  assert.deepEqual(
    (await chatQuery(query, { topic, signal, model: "anything" })).sources,
    [source],
  );
});
test("client handles errors without forwarding upstream messages", async (t) => {
  const mock = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("private", { status: 429 }),
  );
  await assert.rejects(chatQuery("Career"), /wait a minute/);
  mock.mock.mockImplementation(
    async () => new Response("private", { status: 502 }),
  );
  await assert.rejects(chatQuery("Career"), /Chat unavailable/);
});
