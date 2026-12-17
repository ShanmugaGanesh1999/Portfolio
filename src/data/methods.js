const talk = (speaker, title, id) => ({
  speaker,
  title,
  url: "https://www.youtube.com/watch?v=" + id,
});
const tim = talk(
  "Tech With Tim",
  "5 Concepts to Know for Coding with AI Agents",
  "DfAOBID70Q0",
);
const chant = talk(
  "Tom Chant · Scrimba / freeCodeCamp",
  "Codex & AI Coding Agents",
  "ajfQWhGQGLE",
);
const pocock = talk(
  "Matt Pocock",
  "Full Walkthrough of a Workflow for AI Coding",
  "-QFHIoCo-Ko",
);
const factory = talk(
  "Ross Cefalu & Dex Horthy",
  "Stop Prompting, Start Delegating",
  "OU0iA4Xo3Xw",
);
const dodds = talk("Kent C. Dodds", "Closing the Agentic Loop", "Zo4hSRXD1Ww");
const horthy = talk(
  "Dex Horthy",
  "12 Rules for a Software Factory That Doesn’t Ship Slop",
  "-NFMsM2y0Vk",
);
const kumar = talk(
  "Tejas Kumar · IBM",
  "Build a Coding Agent Harness From an Empty Loop",
  "hUCn9ZnXujQ",
);
const sugi = talk(
  "YK Sugi · CS Dojo",
  "7 Agent Orchestration Patterns Backed by Research",
  "IA6tr2Vq-3s",
);

export const methods = [
  {
    id: "foundations",
    title: "Coding with agents",
    summary:
      "What an agent sees, which tools it can use and how it checks its work.",
    intro:
      "I use Claude Code, Codex and GitHub Copilot. My first step is to name the behavior I want and decide what would convince me it works.",
    projects: ["jira-mcp", "guarded-agent"],
    sources: [
      tim,
      chant,
      {
        speaker: "OpenAI",
        title: "Custom instructions with AGENTS.md",
        url: "https://developers.openai.com/codex/guides/agents-md/",
      },
      {
        speaker: "Model Context Protocol",
        title: "Architecture overview",
        url: "https://modelcontextprotocol.io/docs/learn/architecture",
      },
    ],
    sections: [
      {
        id: "loop",
        title: "The agent loop",
        body: "An agent can read a file, run a command and use the result to decide its next move. A good stopping condition comes from the task itself. A bill splitter, for instance, has to account for every cent.",
        note: "On a $100 bill, three shares of $33.33 leave a cent behind. A test can check that the shares sum to 10,000 cents and differ by at most one cent. Repeat that check across totals and group sizes.",
        code: "// Allocate the extra cent to the first share.\nexpect(splitCents(10000, 3)).toEqual([3334, 3333, 3333])",
      },
      {
        id: "inputs",
        title: "Give the change a boundary",
        body: "A useful prompt names the task, points to a working example and describes the expected result. For a bigger feature, I start in planning mode and settle questions like login method and invite permissions before editing files.",
        note: "A comment beside the function can carry the same instruction. Point to a nearby example so the agent can follow its error handling and style.",
        code: "// TODO in api.js\n// Match getPostById in getUserById.\n// Check response.ok before parsing JSON.\n// Include the status code in the error.",
      },
      {
        id: "context",
        title: "Keep project rules close",
        body: "The context window holds the prompt, conversation, instructions and tool output. Start with the relevant files. A short AGENTS.md can point to a check command and project conventions. A reusable skill can explain a less frequent task in detail.",
        note: "In Codex, instructions build from global defaults through the project to the working directory. Closer guidance can refine earlier rules. Compaction summarizes history and truncation drops content. Either can lose detail, so keep decisions in the project and start unrelated tasks in a fresh session.",
      },
      {
        id: "mcp",
        title: "Connect a tool to the loop",
        body: "The Model Context Protocol (MCP) lets an application connect to servers that expose tools and data. The agent can request an action, inspect the result and decide whether the original task is complete.",
        note: "For a layout bug, grant access to the preview and browser tools. A screenshot can confirm the fix. Publishing the site is a separate action. Keep credentials out of prompts, logs and diffs, and restrict tool permissions to the task.",
      },
    ],
  },
  {
    id: "planning",
    title: "Planning a feature",
    summary:
      "Turn a rough idea into a small change someone can try end to end.",
    intro:
      "I want to see the first working version early enough to change my mind. That starts with the decisions that would be expensive to reverse.",
    projects: ["s-stack", "tax-config"],
    sources: [pocock, horthy],
    sections: [
      {
        id: "planning",
        title: "How much planning is enough?",
        body: "A spacing change might take a minute to undo. Changing how a warehouse records inventory could require a migration. Multiply the chance of rework by the cost of that rework to estimate what an early design review could save.",
        note: "For the warehouse, sketch how transfers affect stock at both locations. Ask what happens if a transfer fails halfway through. The numbers in this model are hypothetical.",
      },
      {
        id: "slices",
        title: "Build one path through the system",
        body: "A vertical slice connects the interface, application logic and data store. Let a shopper apply one coupon and see the new total. That first working path exposes mismatches like a UI expecting dollars from an API that returns cents.",
        note: "A deep module keeps pricing rules behind one public function. Tests can exercise discounts, shipping and rounding together without mocking each internal helper.",
        code: "calculateOrderTotal(cart, couponCode)\n// → { subtotalCents, discountCents, totalCents }",
      },
      {
        id: "workflow",
        title: "From a question to a ticket",
        body: "Can coupons stack? Does the discount apply before tax? A short interview can settle those questions. Record the answers and exclusions in a product requirements document, then split it into tickets with explicit dependencies.",
        note: "In a Ralph loop, a script gives the agent one ready ticket per fresh session. Write a failing test, implement the change and rerun checks. Stop at a blocker or the agreed limit. A person tries the result, records follow-ups and retires outdated plans.",
      },
    ],
  },
  {
    id: "verification",
    title: "Testing and review",
    summary:
      "Protect existing behavior, specify new rules and review the resulting diff.",
    intro:
      "A passing test only means something if it checks the right rule. I want a reviewer to be able to spot a wrong assumption before it gets buried in the implementation.",
    projects: ["code-review-agent", "llm-evaluation"],
    sources: [chant, tim, dodds],
    sections: [
      {
        id: "safety",
        title: "Choose what the test protects",
        body: "When the goal is a refactor, first capture behavior that already works. When the goal is a new feature, agree on the expected result and watch the test fail for the right reason.",
        note: "Run the same check after the edit. Inspect the diff for changed expectations, duplicated code or unrelated files. Keep each commit focused enough to review in one sitting.",
      },
      {
        id: "testing",
        title: "Who decides how to round?",
        body: "Suppose SMILE15 takes 15% off $276.97 and the agreed rule is to round the final amount up to the next cent. The calculation gives $235.4245. A test expecting $235.42 would quietly encode a different policy.",
        note: "Review the expected $235.43 first. Then implement the rule and refactor with the test passing. Invalid codes and case sensitivity deserve their own decisions.",
        code: '// Example specification, amounts in cents\nexpect(applyDiscount(27697, "SMILE15")).toBe(23543)',
      },
      {
        id: "pillars",
        title: "Make a pull request reviewable",
        body: "A component map such as primitives.yaml tells the agent what to reuse. An architecture decision record (ADR) explains why the team chose that approach. The pull request should explain the intent, the cleanup, what changed across the system and how to undo it.",
        note: "For a CSV export, find the existing button and access check, then verify the server can stream a large result. A migration that combines name fields needs extra review. Keep the original fields until a restore has been tested.",
      },
    ],
  },
  {
    id: "delegation",
    title: "Delegating work",
    summary:
      "Coordinate isolated workers, manage tools and carry decisions across sessions.",
    intro:
      "In S-Stack, several agents work from the same specification. The interesting part is the handoff. Each worker needs a clear responsibility and a way to show the next person what changed.",
    projects: ["s-stack", "guarded-agent"],
    sources: [factory, kumar],
    sections: [
      {
        id: "workstream",
        title: "One goal, separate workspaces",
        body: "An orchestrator tracks the goal and delegates independent tasks. A shared plan records ownership and acceptance criteria. Separate worktrees isolate edits, while sandboxes can also separate dependencies, processes and ports.",
        note: "A scheduled check or webhook can open a ticket when a page slows down. Assign workers to different bottlenecks. Give each the same benchmark conditions and request a before-and-after trace. Compare the results before combining changes.",
      },
      {
        id: "harness",
        title: "What runs the agent?",
        body: "The harness keeps track of the session. Inside each task, it sends context to the model, validates requested actions against a tool registry and returns the results. A step budget limits retries. An approval check can pause a sensitive action before execution.",
        note: "Keep model access separate from tool execution. That makes it easier to compare a local model with a hosted one or swap file tools for a browser. Run the same evaluation cases after each change.",
      },
      {
        id: "phases",
        title: "Hand off a long task",
        body: "For a migration across 15 routes, start with an inventory. Move five routes at a time and leave a short note about the updated contract, the checks that passed and the work left open.",
        note: "The final phase runs checks across all routes. A clean session helps only when the handoff preserves the decisions that matter. The step counts illustrate how to divide the work.",
      },
      {
        id: "review",
        title: "Act on recurring feedback",
        body: "Group the diff by behavior so a reviewer can follow the data from storage to the screen. Attach a short walkthrough for a UI change. If reviewers leave the same comment repeatedly, turn it into a specific check or example.",
        note: "A lint rule can catch empty catch blocks. A judgment call about whether a React effect is necessary belongs in a review guide with examples. Give the reviewer the standards directly.",
        code: '{\n  "rules": {\n    "no-empty": "error",\n    "complexity": ["error", 10]\n  }\n}',
      },
    ],
  },
  {
    id: "orchestration",
    title: "Agent orchestration",
    summary:
      "Explore seven ways to split, compare and verify work across agents.",
    intro:
      "More workers introduce more handoffs. I keep dependent work in sequence and use parallel agents when they can work independently or challenge the same idea from different angles.",
    projects: ["s-stack", "llm-evaluation"],
    sources: [sugi],
    sections: [
      {
        id: "patterns",
        title: "Seven ways to coordinate agents",
        body: "Each pattern answers a different question. Who owns a change? Who checks it? If there are several possible solutions, what makes one worth keeping?",
        note: "When workers need the same files, agree on the interface first and assign a single owner. Pass the exact acceptance criteria with each assignment. Summaries are useful for progress updates, but a missing constraint can change the answer.",
      },
      {
        id: "chooser",
        title: "Which approach fits?",
        body: "Start with the smallest team that can do the job. A measurable goal lets you compare competing attempts. A design question calls for judgment. A change that affects several systems deserves another review.",
        note: "For a dark mode feature, agree on the names of the color tokens first. Then one worker can define them, another can build the toggle and a third can update the docs. A fresh reviewer checks contrast across both themes.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Shipping and feedback",
    summary:
      "Connect incoming work to quality checks, controlled releases and follow-up.",
    intro:
      "I want the release plan to answer two questions. How would we notice a problem, and how would we limit its impact?",
    projects: ["code-review-agent", "llm-gateway"],
    sources: [dodds, horthy],
    sections: [
      {
        id: "pressure",
        title: "What starts work and what stops it?",
        body: "Bug reports, monitoring alerts and product requests create forward pressure. Backpressure comes from the checks that can send a change back for revision. Both belong in the same workflow.",
        note: "A single script can run lint, type checks, tests and a build. A browser test should exercise the real interaction. Route a failed check back with its output and require human review for high-impact changes.",
        code: "# Checks for this portfolio\nnpm run lint && npm test && npm run build",
      },
      {
        id: "release",
        title: "Follow a change into production",
        body: "A deployment can pass every automated test and still surprise users. Roll out a change to a small group first, compare errors and latency, and keep a way to disable the new behavior.",
        note: "A feature flag can switch off a code path. It cannot restore deleted data. Keep tested backups and a recovery plan. Turn incidents, user reports and slow development steps into follow-up tickets.",
      },
      {
        id: "stack",
        title: "What the team needs to own",
        body: "Infrastructure, agent tools and coordination software can come from vendors. A team still needs a reproducible development setup and a way to tell whether the product meets its own requirements.",
        note: "An experiment can start as a disposable prototype behind a flag. Before keeping it, compare it with the original using the same checks, review the user experience and save the decision alongside the code.",
      },
    ],
  },
];
