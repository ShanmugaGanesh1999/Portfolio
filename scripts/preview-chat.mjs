// Vite preview uses the same retrieval and scope checks, with no provider access.
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
export async function previewChat(server) {
  const moduleURL = (path) => pathToFileURL(resolve(path)).href;
  await import(moduleURL("scripts/build-worker-context.mjs"));
  const { default: worker } = await import(moduleURL("worker/index.js"));
  server.middlewares.use("/api/chat", async (req, res) => {
    if (req.method !== "POST") {
      res.writeHead(405).end();
      return;
    }
    try {
      const url = "http://" + req.headers.host + "/api/chat";
      const request = new Request(url, {
        method: "POST",
        headers: req.headers,
        body: req,
        duplex: "half",
      });
      const response = await worker.fetch(request, {
        CHAT_RATE_LIMITER: { limit: async () => ({ success: true }) },
      });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
    } catch {
      res.writeHead(400).end();
    }
  });
}
