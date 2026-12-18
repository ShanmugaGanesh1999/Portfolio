// A single SQLite-backed Durable Object coordinates all edge locations.
// Keep only timestamps and a daily pseudonym, never prompts or IP addresses.
export class ChatQuota {
  constructor(state) {
    this.storage = state.storage;
  }
  async fetch(request) {
    const visitor = await request.text();
    const now = Date.now();
    const result = await this.storage.transaction(async (tx) => {
      const recent = ((await tx.get("calls")) || []).filter(
        (c) => now - c.time < 86400000,
      );
      const limited =
        recent.length >= 45 ||
        recent.filter((c) => now - c.time < 60000).length >= 12 ||
        recent.filter((c) => c.visitor === visitor).length >= 8;
      if (!limited) await tx.put("calls", [...recent, { visitor, time: now }]);
      return !limited;
    });
    return new Response(null, { status: result ? 204 : 429 });
  }
}
