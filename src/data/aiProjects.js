// These case studies also feed the project directory and portfolio assistant.
export const aiProjects = [
  {
    id: "s-stack",
    title: "S-Stack",
    area: "Multi-agent orchestration",
    intro:
      "I built S-Stack to coordinate development agents around one specification. Each agent has a defined role, and engineers can inspect the work before approving a change.",
    sections: [
      [
        "One specification, several agents",
        "A feature often needs implementation, tests and documentation. S-Stack starts with the requirement, assigns responsibilities to specialized agents and routes work to the appropriate model. Each role works from the same acceptance criteria.",
      ],
      [
        "What reaches code review",
        "S-Stack runs developer checks and tests, collects the results and prepares the pull request and engineering notes. Approval steps give an engineer a point to inspect the evidence and decide whether the work can proceed.",
      ],
      [
        "How I use coding assistants",
        "I use Claude Code, OpenAI Codex and GitHub Copilot in my development workflow. I start with the expected behavior and constraints, review the proposed changes and check the tests against the original requirement.",
      ],
    ],
    related: ["code-review-agent", "jira-mcp", "guarded-agent"],
  },
  {
    id: "guarded-agent",
    title: "Guarded AI Agent",
    area: "LangGraph & human approval",
    repo: "llm-guarded-agent",
    intro:
      "I built a LangGraph agent that can propose an action and pause for a person to approve it. The important design decision was where to put that pause.",
    sections: [
      [
        "Proposing an action",
        "Consider a support request that needs a change to an account. The agent can gather the relevant information and explain the proposed change. At this stage the person reviewing it can still say no.",
      ],
      [
        "Making approval part of the workflow",
        "The workflow puts a review step between the proposal and the tool that performs the action. That separation lets a person evaluate what the agent intends to do before it changes anything.",
      ],
    ],
    related: ["s-stack", "jira-mcp", "llm-evaluation"],
  },
  {
    id: "code-review-agent",
    title: "AI Code Review Agent",
    area: "Developer automation",
    intro:
      "I built a pull request review agent for GitHub Enterprise using GitHub Copilot. It helped 24 developers review roughly 900 pull requests.",
    sections: [
      [
        "Checking a pull request",
        "The agent reviews the proposed changes against engineering standards, identifies code issues and corrects minor problems. That leaves the reviewer more time to consider the behavior of the change.",
      ],
      [
        "Keeping issues visible",
        "For findings that need follow-up, the agent creates GitHub issues. Unresolved checks can block a merge so a finding stays visible until the team addresses it.",
      ],
    ],
    related: ["s-stack", "jira-mcp", "cover-the-codebase"],
  },
  {
    id: "hybrid-rag",
    title: "Hybrid RAG",
    area: "Document retrieval",
    repo: "llm-hybrid-rag",
    intro:
      "I combined keyword and vector search to answer questions against private documents. Each answer points back to the passages it draws on.",
    sections: [
      [
        "Two ways to find a passage",
        "A product code rewards an exact match. A question about how to return an item might never use the phrase “return policy.” I combine both searches and rerank the candidates before passing the best passages to the model.",
      ],
      [
        "Checking the answer",
        "Tenant isolation limits retrieval to the right collection of documents. Citations let the reader open the evidence and check whether the generated answer represents it accurately.",
      ],
    ],
    related: ["fish-furniture", "llm-evaluation", "llm-gateway"],
  },
  {
    id: "jira-mcp",
    title: "Jira MCP Server",
    area: "Tool integration",
    intro:
      "I built an AWS-hosted MCP server that connects GitHub Enterprise changes to Jira requirements. It helps developers keep tickets current without guessing which issue a pull request belongs to.",
    sections: [
      [
        "Matching a change to a requirement",
        "The server uses the code changes and the business requirement to identify the Jira ticket associated with a pull request.",
      ],
      [
        "Handling uncertain matches",
        "If several tickets might fit, the workflow asks the developer to confirm the match before updating the ticket status. That keeps a plausible match from changing the wrong issue.",
      ],
    ],
    related: ["code-review-agent", "guarded-agent"],
  },
  {
    id: "llm-gateway",
    title: "LLM Gateway",
    area: "Model routing",
    repo: "llm-gateway",
    intro:
      "I built a gateway that centralizes model selection, usage limits and spending controls for applications that call language models.",
    sections: [
      [
        "Routing requests",
        "The gateway handles routing and budget checks in one place. That gives applications a consistent way to request a model without implementing their own usage policies.",
      ],
      [
        "Repeat requests and outages",
        "Caching can avoid paying for a repeated request. When a provider is unavailable, failover gives the application another route to a response.",
      ],
    ],
    related: ["llm-evaluation", "hybrid-rag"],
  },
  {
    id: "text-to-sql",
    title: "Text-to-SQL",
    area: "Conversational analytics",
    repo: "llm-text-to-sql",
    intro:
      "I built a way to ask a reporting question in plain language, validate the generated SQL and describe how to visualize the result.",
    sections: [
      [
        "From a question to a query",
        "A question like “How did monthly sales change by region?” needs a time interval, a grouping and a measure. Generating a query makes those choices explicit and gives the system a chance to validate the SQL.",
      ],
      [
        "From rows to a chart",
        "A chart specification describes how the columns map to the visual. In the sales example, month belongs on the horizontal axis, sales on the vertical axis and each region gets its own series.",
      ],
    ],
    related: ["fish-furniture", "llm-evaluation"],
  },
  {
    id: "llm-evaluation",
    title: "LLM Evaluation Framework",
    area: "Model evaluation",
    repo: "llm-eval-harness",
    intro:
      "I built a regression testing framework for model responses. It gives teams a repeatable way to check how a change affects answer quality before a release.",
    sections: [
      [
        "Repeatable comparisons",
        "An evaluation dataset keeps the questions consistent across runs. Automated scoring makes it possible to compare a proposed change with an earlier result on the same examples.",
      ],
      [
        "Release checks",
        "A prompt change can improve one answer while making another less reliable. Running the evaluation as a release check surfaces those regressions while there’s still time to investigate.",
      ],
    ],
    related: ["guarded-agent", "hybrid-rag", "llm-gateway"],
  },
].map((project) => ({ ...project, company: "Independent project", ai: true }));
