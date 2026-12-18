# Portfolio workspace release

## Runtime configuration

AI requests go through `/api/chat` on the portfolio Worker. Set the Worker runtime secret `OPENROUTER_API_KEY` in Cloudflare (or `npx wrangler secret put OPENROUTER_API_KEY`). A build-only `VITE_OPENROUTER_API_KEY` does not configure the runtime and is no longer used. Never put the provider key into a Vite variable. Rotate any key previously distributed in client assets.

Run `npm run build` to generate the allowlisted public context and build the site. The Worker sends only a visitor’s current question and matching public excerpts to OpenRouter’s free router. The server selects the model, prompt and sources. It never forwards a client-supplied transcript. Ask Me keeps up to six exchanges in page memory. Only the primary source path is sent back with a follow-up.

Cloudflare applies six requests per IP per minute at each location. One SQLite-backed ChatQuota Durable Object coordinates provider reservations across locations. The limits are 12 per minute and 45 per rolling day, including failed attempts. Each IP gets a daily pseudonym and up to eight reservations under that pseudonym. The object retains timestamps and pseudonyms for the latest window and prunes them on the next reservation. Exact public suggestion answers may be reused in the same Worker instance. Other OpenRouter clients can consume the account’s remaining quota.

Run `npm run build` and `npx wrangler dev` for a full-stack preview. Without a runtime secret, relevant questions show labeled portfolio notes. For an optional local provider test, use an ignored `.dev.vars` file. Keep production credentials in Cloudflare only.

## Verification

Run `npm test`, `npm run lint`, `npm audit` and `npm run build`. Check the project views and navigation at desktop and mobile sizes. On `/ask`, verify the scope reply, source links, follow-ups, stop control and reset. After deployment, verify that an in-scope question returns the AI label and a valid local source. A portfolio excerpt alone does not establish provider availability.
