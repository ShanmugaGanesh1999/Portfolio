import { aiProjects } from "./aiProjects.js";
// IDs double as stable links, including the original architecture routes.
export const studies = [
  {
    id: "cover-the-codebase",
    ai: true,
    title: "Cover the Codebase",
    company: "Sherwin-Williams",
    area: "AI-assisted development",
    art: "wave",
    intro:
      "How do you know whether engineers are applying what they learn about AI? I led a team of five engineers building a platform that connects learning progress with engineering activity for more than 2,000 learners.",
    sections: [
      [
        "Following a learner across tools",
        "A developer might use one address for GitHub and another for training. I built a service that matches accounts across GitHub, Entra ID, Pluralsight and Copilot. Combining exact and fuzzy matching resolved more than two million records to learner IDs at a 98% match rate.",
      ],
      [
        "From raw events to 23 measures",
        "I designed a Databricks pipeline that keeps raw events in Bronze, reconciles identities in Silver and publishes adoption metrics in Gold. With more than 1.3 million events a day, skewed joins mattered. Partitioning, broadcast joins and Z-ordering cut runtime by 33%.",
      ],
      [
        "Making rewards auditable",
        "The Next.js application takes learners through five stages, assessments and rewards. I designed the PostgreSQL points ledger so that a corrected event changes the balance without awarding points twice. I tested Lakebase with bulk inserts of over five million rows and 2,000 concurrent queries.",
      ],
      [
        "AI-assisted development",
        "We used Claude Code and GitHub Copilot as part of the engineering workflow. I set review and test standards for the team. The platform itself connected learning progress to activity in developer tools so we could study how people applied that training.",
      ],
      [
        "Engineering leadership",
        "I owned architecture, reviews and test standards, from authentication with Entra ID and Better Auth to Drizzle migrations and Kubernetes deployment. Configurable ingestion also gives the team a way to bring in data from Claude, Codex, SonarQube, SonarCloud, ServiceNow and Jira.",
      ],
    ],
  },
  {
    id: "fish-furniture",
    ai: true,
    title: "Fish Furniture OS",
    company: "Musk and Gale",
    area: "Retail systems & AI assistants",
    art: "chair",
    intro:
      "A sofa sale starts in the showroom. It can end weeks later with a warehouse pickup, a delivery or a return. I worked with Fish Furniture’s owners and staff to bring those handoffs into one retail system.",
    sections: [
      [
        "From checkout to delivery",
        "I connected customer profiles, purchase history, payments and receipts to order entry. Staff can check inventory, generate a vendor-specific purchase order, receive stock in the warehouse and schedule delivery against the same order.",
      ],
      [
        "Reconciling a sale",
        "A return changes the customer balance and can also affect a salesperson’s commission. I worked on payment reconciliation, commissions, bonuses and adjustments, with permissions and audit logs so staff can trace a calculation back to its transactions.",
      ],
      [
        "Automating the paperwork",
        "I built workflows for Shopify orders, Airtable synchronization, invoice PDFs and customer and vendor messages. Redis and BullMQ handle background work and retries. Sales, inventory and profitability dashboards give managers a view across those operations.",
      ],
      [
        "Two AI prototypes",
        "Fish Assist retrieves answers from company documentation using Amazon Bedrock and OpenSearch. Fish Insights explores a different question, such as which orders are waiting on stock, through MCP tools with controlled access to operational data. I built the foundations for both.",
      ],
      [
        "Technology",
        "Next.js, React, TypeScript, Node.js, FastAPI, AWS, DynamoDB, MongoDB, S3 and CloudFront.",
      ],
    ],
  },
  ...aiProjects,
  {
    id: "zoho",
    title: "Zoho CRM",
    company: "Zoho",
    area: "Five CRM features",
    intro:
      "I worked on five Zoho CRM features, ranging from the form a salesperson opens during a call to the background processing that keeps an account’s totals accurate.",
    sections: [
      [
        "Creating and finding records",
        "Quick Create lets a salesperson add a missing record without leaving a form. Recent Items makes the next visit faster. I worked on both sides of that workflow, including the storage behind each user’s recent history.",
      ],
      [
        "Keeping records consistent",
        "I built non-blocking validation for creates and edits, modernized tax configuration across integrated products and used Kafka to keep summary fields in sync after a related record changed.",
      ],
    ],
    related: [
      "tax-config",
      "recent-items",
      "quick-create",
      "record-validation",
      "rollup-summary",
    ],
  },
  {
    id: "tax-config",
    title: "Tax configuration",
    company: "Zoho",
    area: "API design",
    intro:
      "I rebuilt the Java tax configuration service for Zoho CRM while keeping at least seven integrated systems working through the transition.",
    sections: [
      [
        "One change, several clients",
        "A tax setting can affect a quote, the sales order that follows it and the final invoice. Changing a shared response format could break an older integration even if the calculation itself was correct.",
      ],
      [
        "A versioned migration",
        "I used versioned APIs to separate the new configuration model from the contract existing clients consumed. That let integrations move to the new behavior on their own release schedules.",
      ],
    ],
  },
  {
    id: "recent-items",
    title: "Recent Items",
    company: "Zoho",
    area: "Caching",
    intro:
      "I redesigned how Zoho CRM remembers the last 20 records each user accessed, cutting retrieval latency by 50%.",
    sections: [
      [
        "A short list across modules",
        "A salesperson might jump from a contact to a deal and back to the same contact. Recent Items has to put that contact first, keep a single entry for it and retain the rest of the history in order.",
      ],
      [
        "Keeping reads small",
        "I changed the storage and caching strategy around a bounded, per-user list. The dropdown could retrieve the newest entries directly instead of reconstructing a timeline every time someone opened it.",
      ],
    ],
  },
  {
    id: "quick-create",
    title: "Quick Create",
    company: "Zoho",
    area: "Record creation",
    intro:
      "I worked on Quick Create, the compact CRM form that lets someone add a related record without interrupting their current task.",
    sections: [
      [
        "The missing contact",
        "Imagine preparing a deal and discovering that the buyer is missing from the contact lookup. Quick Create lets the salesperson enter the contact there, select it and continue the deal.",
      ],
      [
        "A short form with real rules",
        "The tricky part is deciding which fields belong in the smaller form. The module layout and its required fields still matter. A field that becomes mandatory after another selection needs to appear before the user saves.",
      ],
    ],
  },
  {
    id: "record-validation",
    title: "Custom validation rules",
    company: "Zoho",
    area: "Java NIO",
    intro:
      "I built the Java NIO engine that checks custom business rules when people create or edit CRM records. It processed 2.3 million records per hour.",
    sections: [
      [
        "Checking the proposed record",
        "A company might require a reason for a large discount. A change to the discount alone can make a previously valid record incomplete. The check needs the proposed values and the business rules that apply to that record.",
      ],
      [
        "Handling concurrent requests",
        "I used non-blocking I/O so a worker didn’t have to wait on one request before making progress on others. A failed check needs to reach the person saving the form while they can still correct the input.",
      ],
    ],
  },
  {
    id: "rollup-summary",
    title: "Kafka rollup summaries",
    company: "Zoho",
    area: "Event streaming",
    intro:
      "I built a Kafka pipeline that updates a parent record’s summary fields whenever a related child record changes. The pipeline processed 1.8 million record events per second.",
    sections: [
      [
        "When a deal changes accounts",
        "Suppose a $2,000 deal moves from an account worth $9,000 to one worth $3,000. The first total falls to $7,000 and the second rises to $5,000. A consumer needs both the previous and current account IDs to get both sides right.",
      ],
      [
        "Separating writes from aggregation",
        "I moved aggregation onto a Kafka stream so a salesperson could save a record without waiting for every parent summary to update. There’s a trade-off. A dashboard can show the previous total briefly while consumers process the change.",
      ],
      [
        "Which totals need a second look?",
        "Sums and counts can use the difference between the old and new values. If the largest deal moves away, subtracting its value won’t tell you the next largest deal. The consumer needs to check the remaining records. Replaying the same event should leave both totals unchanged.",
      ],
    ],
  },
  {
    id: "market-data",
    title: "Market data aggregation",
    company: "Musk and Gale",
    area: "Banking & risk",
    intro:
      "For a banking customer, I led a team of three engineers building a Java and Python platform that brings 40 vendor feeds into a shared view of 3.1 million financial instruments.",
    sections: [
      [
        "One instrument, multiple identifiers",
        "I built a security master that reconciles CUSIPs, ISINs and tickers into canonical IDs. Vendor-specific schema mappings let us add feeds without deploying new code.",
      ],
      [
        "Data for risk management",
        "I translated compliance, governance and risk requirements into validation and quality scoring rules. A consistent identifier helps analysts spot duplicate exposure when two sources describe the same security differently.",
      ],
      [
        "From policy to engineering tasks",
        "I broke financial data, governance and compliance requirements into backend tasks for sprint planning. In our sprint reviews, we recorded 87% feature clarity. I also set data modeling standards and reviewed the team’s designs.",
      ],
      [
        "Keeping up with incoming prices",
        "WebSockets and Celery processed 1.8 million records an hour, more than 43 million per day. The ingestion layer handles timeouts and retries so a slow vendor doesn’t interrupt the rest of the feeds.",
      ],
      [
        "Serving analysts",
        "I designed schemas for encrypted financial data and tuned PostgreSQL indexes across 45 million rows, improving query performance by 41%. Smaller payloads and fewer service calls cut Django REST API latency by 32% for customer and internal React tools.",
      ],
    ],
  },
  {
    id: "upwin",
    ai: true,
    title: "UPwin AI",
    company: "Musk and Gale",
    area: "Technology consulting",
    intro:
      "I provided technology consulting for UPwin AI, a sales tool that helps representatives decide which leads to follow up with, why a prospect needs attention and what to do next.",
    sections: [
      [
        "The salesperson’s view",
        "Consider an account that revisits a pricing page after a meeting. Bringing that activity together with CRM history gives the rep a reason to follow up, a suggested next step and a draft message to review.",
      ],
      [
        "The manager’s view",
        "A manager needs to see whether high-priority accounts have an owner and whether follow-ups are happening on time. The same activity signals can highlight gaps across the team.",
      ],
    ],
    link: ["Visit UPwin AI", "https://upwinai.com/"],
  },
  {
    id: "ohio-healthcare",
    title: "Medical company in Ohio",
    company: "Healthcare",
    area: "Technology consulting",
    intro:
      "I provided technology consulting for a medical company in Ohio that offers direct primary care and virtual visits.",
    sections: [
      [
        "Continuity of care",
        "Members work with a care team over time. When a request passes from one team member to another, everyone needs to know what’s already been done and who will follow up.",
      ],
      [
        "How I approach healthcare consulting",
        "I start with a concrete question. When a member asks for help, who sees the request, what information do they need and how does the next person know that someone followed up? Mapping those handoffs helps a team decide where software could help and where a conversation matters most.",
      ],
    ],
  },
  {
    id: "nova",
    title: "NOVA",
    company: "Musk and Gale",
    area: "Equity research",
    intro:
      "I worked on an equity research terminal where analysts can investigate a company, review its financials and test portfolio decisions in simulation.",
    sections: [
      [
        "Research workspace",
        "The terminal brings filings, price histories and economic indicators together. Reports connect company fundamentals with valuation ratios and risk assessments so an analyst can move from a market signal to the underlying evidence.",
      ],
      [
        "Portfolio simulation",
        "NOVA monitors market changes, evaluates opportunities and applies execution and risk constraints to simulated positions. Background jobs manage price updates, historical backfills and external risk signals. The terminal keeps research and simulation state available between sessions.",
      ],
      [
        "Working locally",
        "The React applications and Express API share a persistent MongoDB store in a Docker environment. This makes it possible to inspect stored research and test the application independently of live scheduled jobs.",
      ],
    ],
    related: ["nova-broadcast", "market-data"],
  },
  {
    id: "nova-broadcast",
    title: "NOVA Broadcast",
    company: "Musk and Gale",
    area: "Financial publishing",
    intro:
      "I worked on NOVA Broadcast, a subscription publication that gives every reader the same five equity research selections each market day.",
    sections: [
      [
        "Publishing an edition",
        "Scheduled work ingests market data and SEC filings, scores the candidates and assembles a dated edition. Storing the edition preserves what readers saw on a particular day, even after new filings arrive.",
      ],
      [
        "Reading and search",
        "Subscribers can open earlier editions or search by symbol. Stored research lets a repeat visit reuse the existing result. The publication also brings together sign-in, subscriptions, invoicing and email delivery.",
      ],
      [
        "Storage design",
        "The standalone Next.js design separates large research documents and price histories in S3 from the account, billing and lookup records in DynamoDB.",
      ],
    ],
    related: ["nova"],
  },
  {
    id: "microbiome",
    ai: true,
    title: "Microbiome data quality",
    company: "Case Western Reserve University",
    area: "School of Medicine",
    intro:
      "At the School of Medicine I worked with over 32,000 Human Microbiome Project samples spanning more than 48 TB. I built an AI-assisted quality system to catch problems before they reached downstream analysis.",
    sections: [
      [
        "Comparing cohorts",
        "I standardized metadata, reconciled duplicate records and added automated checks across cohorts. Feature validation, statistical filtering and anomaly detection reduced false-positive carryover by 35%.",
      ],
      [
        "Repeatable analysis",
        "I built a Python pipeline on a high-performance computing cluster using QIIME2 and DADA2. A consistent path from ingestion through quality checks and taxonomy profiling cut turnaround time by 30% and improved reproducibility by 39%.",
      ],
    ],
  },
  {
    id: "bioinvision",
    ai: true,
    title: "BioInVision",
    company: "BioInVision",
    area: "Medical imaging",
    intro:
      "I worked with researchers on three imaging applications, from generating virtual stains to navigating large volumes of microscopy data.",
    sections: [
      [
        "StainViz",
        "I implemented and evaluated CycleGAN and Pix2Pix models for virtual histology and fluorescence views. I connected image processing, inference in PyTorch, and the interface researchers used to compare results. The research explored whether digital representations could reduce repeated physical staining.",
      ],
      [
        "CryoViz Web Viewer",
        "I developed a browser viewer for high-resolution volumes. Researchers can move among planes, inspect a 3D view, annotate images and share selected datasets with collaborators without transferring the entire volume to each workstation.",
      ],
      [
        "IschemiaViz",
        "I contributed to desktop software for medical image processing, visualization, AI integration and reporting. The imaging work spanned Qt and DICOM alongside React, Next.js, Java, Spring Boot and PostgreSQL.",
      ],
      [
        "Research for business development",
        "A separate AI-assisted workflow helped identify and qualify potential customers. It ranked prospects with evidence and prepared personalized outreach for human review.",
      ],
    ],
  },
  {
    id: "access-mgmt",
    title: "Campus identity & access",
    company: "Case Western Reserve University",
    area: "Archived project",
    intro:
      "A campus identity project built around Java microservices, Spring Security, OAuth 2.0 and OpenID Connect.",
    sections: [
      [
        "From login to authorization",
        "Signing in confirms a person’s identity. The next decision depends on their role, department or enrollment status. The walkthrough explores single sign-on, fine-grained policies and how directory changes reach downstream services.",
      ],
    ],
  },
  {
    id: "ml-lead-scoring",
    ai: true,
    title: "CRM lead allocation & scoring",
    company: "Augusta Hitech",
    area: "Sales automation",
    intro:
      "I built Angular and Node.js sales and marketing tools that increased qualified lead retention by 60% and customer engagement by 32%.",
    sections: [
      [
        "Getting a lead to the right person",
        "I automated lead distribution and gave sales teams a live view of assignments and follow-up activity. Reusable Angular components and REST APIs connected the marketing and sales workflows.",
      ],
      [
        "Prioritizing follow-up",
        "The technical walkthrough explores how a gradient boosting model ranks leads using firmographic and behavioral signals, and how a routing service can balance those scores against representative availability.",
      ],
    ],
  },
  {
    id: "scope-ai",
    title: "ScopeAI",
    company: "Independent project",
    area: "Property inspections",
    ai: true,
    intro:
      "ScopeAI helps an inspector turn observations about property damage into an inspection report.",
    sections: [
      [
        "From observation to report",
        "A report needs to make clear which part of a property was inspected and what the inspector saw. A ceiling stain in the kitchen and one in the hallway need separate references, even if the descriptions sound similar.",
      ],
    ],
  },
  {
    id: "sec-gpt",
    title: "SEC GPT",
    company: "Independent project",
    area: "Financial research",
    ai: true,
    intro:
      "SEC GPT helps readers investigate a company by asking questions about its public filings.",
    sections: [
      [
        "Comparing reporting periods",
        "A revenue figure only makes sense in context. A reader comparing two quarters needs the same metric, currency and period length in each filing. The filing itself is where the reader can check those details.",
      ],
    ],
  },
  {
    id: "fintrack",
    title: "FinTrack",
    company: "Independent project",
    area: "Personal finance",
    intro:
      "FinTrack brings expenses together so a person can see where their money went.",
    sections: [
      [
        "Reconciling a month",
        "Consider a grocery purchase followed by a partial refund. The history should preserve both entries while the spending summary shows their net effect.",
      ],
    ],
  },
  {
    id: "intersection",
    title: "Intersection",
    company: "Independent project",
    area: "Event management",
    repo: "Intersection",
    intro:
      "Intersection connects student registration, judging and event administration through three dashboards.",
    sections: [
      [
        "Three views of one event",
        "Students register their submissions, judges evaluate entries, and administrators coordinate the event. The same submission needs to be identifiable in all three views, even when two teams choose the same project name.",
      ],
    ],
  },
  {
    id: "skilltrack",
    title: "SkillTrack",
    company: "Independent project",
    area: "Course enrollment",
    repo: "learning-management-and-course-enrollment",
    intro:
      "SkillTrack separates sign-in, course management and enrollment into Spring Boot services behind a Spring Cloud Gateway.",
    sections: [
      [
        "A learner joins a course",
        "An Angular interface brings the workflows together. The course service describes what a learner can join. The enrollment service records which learner joined which course. Changing a course title should leave those memberships intact.",
      ],
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce platform",
    company: "Independent project",
    area: "Order management",
    repo: "ecommerce-order-management-system",
    intro:
      "An Angular storefront routes customer, catalog and order requests through Spring Cloud Gateway to three Spring Boot services.",
    sections: [
      [
        "Who owns the order?",
        "Each service has its own MySQL database. The catalog can change a price after checkout. The order record needs to preserve what the customer agreed to pay when the purchase was placed.",
      ],
    ],
  },
];
