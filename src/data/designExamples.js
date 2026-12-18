// Illustrative records and edge cases, separate from claims about shipped work.
export const designExamples = {
  "cover-the-codebase": {
    flow: [
      [
        "Activity feeds",
        "Preserve each training or engineering event alongside its source ID in the Bronze layer.",
      ],
      [
        "Identity matching",
        "Resolve GitHub, Entra ID and training accounts to one learner in Silver. Keep ambiguous matches separate.",
      ],
      [
        "Adoption metrics",
        "Group reconciled activity into the 23 measures in Gold. Only eligible events contribute points.",
      ],
      [
        "Learner ledger",
        "Read the learner’s balance and progress from PostgreSQL for the Next.js dashboard.",
      ],
    ],
    decision:
      "A source can correct an event after a reward has been granted. Keeping raw events and ledger entries separate makes it possible to explain the correction.",
    example: {
      source: "training",
      event: "completion-42",
      learner: "L17",
      previousPoints: 20,
      newPoints: 15,
    },
    rule: "Find the existing credit by source and event. Apply the difference of −5 to the same learner and retain the original credit for audit.",
    check:
      "When the correction arrives again, the recorded award is already 15. The balance must stay unchanged.",
  },
  "fish-furniture": {
    flow: [
      [
        "Showroom",
        "Attach customer, item, agreed price and payment to the sales order.",
      ],
      [
        "Inventory",
        "Reserve stock or create a vendor purchase order for anything missing.",
      ],
      [
        "Warehouse",
        "Record receipts against the order line before offering delivery or pickup.",
      ],
      [
        "Fulfillment",
        "Complete the handoff and queue receipt and delivery messages through BullMQ.",
      ],
    ],
    decision:
      "Order history belongs in the retail system. PDF generation and customer messages can run separately so their retries never reopen a sale.",
    example: {
      order: "SO-42",
      line: "sofa",
      ordered: 2,
      received: 1,
      reserved: 0,
    },
    rule: "Allocate the received unit to the order. One unit is still outstanding, so keep full delivery pending.",
    check:
      "Replay the same warehouse receipt. Its receipt ID should prevent a second allocation or a premature delivery notice.",
  },
  "s-stack": {
    flow: [
      [
        "Specification",
        "Turn the requested behavior into explicit acceptance criteria.",
      ],
      [
        "Delegation",
        "Assign implementation, testing and documentation tasks against the same specification version.",
      ],
      [
        "Verification",
        "Collect the patch and the results of the checks for that revision.",
      ],
      [
        "Review",
        "Present the evidence and proposed pull request to the engineer responsible for approval.",
      ],
    ],
    decision:
      "Parallel agents can finish at different times. Tying their evidence to one revision keeps an older test run from approving a newer patch.",
    example: {
      spec: "export-v2",
      revision: "r8",
      checksFor: "r7",
      approval: "pending",
    },
    rule: "Compare the revision attached to the test report with the current patch. Run the checks against r8 before requesting approval.",
    check: "A late success for r7 must leave the current revision pending.",
  },
  "guarded-agent": {
    flow: [
      ["Support ticket", "Read ticket context and the operator’s request."],
      [
        "Proposal",
        "Validate the model’s proposed action against a strict schema.",
      ],
      [
        "Approval",
        "Pause the LangGraph thread for an authorized reviewer to approve the specific change.",
      ],
      [
        "Write",
        "Apply an approved action once and store its result in the same transaction.",
      ],
    ],
    decision:
      "Read operations can proceed immediately. Closing a ticket requires explicit approval of the exact action, so a model response alone cannot authorize a write.",
    example: {
      ticket: "T17",
      action: "close",
      proposal: "P5",
      decision: "approved",
    },
    rule: "Look up P5 on the server. Check the reviewer and the ticket, then commit the close and the execution record together.",
    check:
      "A repeated approval should return the existing result. A revised proposal needs a fresh decision.",
  },
  "code-review-agent": {
    flow: [
      [
        "Pull request",
        "Identify the changed files and the commit under review.",
      ],
      [
        "Copilot review",
        "Compare the diff with the repository’s engineering standards.",
      ],
      [
        "Findings",
        "Separate small fixes from issues that require an engineer’s attention.",
      ],
      [
        "Merge checks",
        "Attach results to the reviewed commit and surface unresolved checks before merge.",
      ],
    ],
    decision:
      "A comment gives context while a required check can keep a branch from merging. The distinction keeps advisory feedback from blocking every change.",
    example: {
      pullRequest: 81,
      reviewedCommit: "a17",
      head: "b20",
      finding: "missing test",
    },
    rule: "Keep the finding attached to a17. Request a new review for b20 before reporting a passing check.",
    check:
      "Force a review to finish after another commit lands. The earlier result must never mark the new head as reviewed.",
  },
  "hybrid-rag": {
    flow: [
      [
        "Question",
        "Resolve the caller’s tenant before querying the document index.",
      ],
      [
        "Two searches",
        "Run dense and BM25-weighted sparse retrieval in Qdrant with the same tenant constraint.",
      ],
      [
        "Ranking",
        "Fuse the result lists by reciprocal rank and rerank the shortlisted passages.",
      ],
      [
        "Citations",
        "Validate the answer’s references against the passages that actually reached the model.",
      ],
    ],
    decision:
      "A keyword search can find an exact part number while a semantic search can find a paraphrased policy. Combining rankings avoids comparing incompatible raw scores.",
    example: {
      tenant: "store-4",
      query: "Return policy for A12",
      passages: ["C1", "C2"],
      citations: ["C3"],
    },
    rule: "Build an allowed set from the retrieved passages. C3 has no corresponding passage, so the answer cannot be presented as supported.",
    check:
      "When the only relevant document belongs to a different tenant, return insufficient evidence.",
  },
  "jira-mcp": {
    flow: [
      [
        "GitHub change",
        "Read the pull request title, description and changed behavior.",
      ],
      [
        "MCP server",
        "Look up candidate Jira requirements through the AWS-hosted service.",
      ],
      [
        "Ticket match",
        "Compare candidate descriptions and ask the developer to resolve ambiguity.",
      ],
      [
        "Transition",
        "Apply the intended status change to the confirmed issue.",
      ],
    ],
    decision:
      "A branch name can refer to a parent issue while the implementation belongs to a subtask. A short confirmation is cheaper than an incorrect status change.",
    example: {
      pullRequest: 73,
      candidates: ["APP-13", "APP-14"],
      confirmedIssue: null,
    },
    rule: "Return both candidates for review. Only transition an issue when the selected key matches one of the candidates and the transition is available.",
    check:
      "If the developer cancels, the server should make zero changes to Jira.",
  },
  "llm-gateway": {
    flow: [
      [
        "Client",
        "Send the request with a virtual key and logical model group.",
      ],
      [
        "Policy",
        "Check tenant access, request rate, token quota and remaining budget.",
      ],
      [
        "Routing",
        "Check the tenant’s cache or select an eligible provider deployment.",
      ],
      [
        "Accounting",
        "Return the provider response and record actual token use and cost.",
      ],
    ],
    decision:
      "A shared endpoint lets the provider change without modifying every client. A fallback still has to respect the tenant’s allowed models and budget.",
    example: {
      tenant: "team-a",
      group: "smart",
      remainingCents: 8,
      estimatedCents: 12,
    },
    rule: "Compare the estimate with the available budget before dispatch. Reject the request when the estimate exceeds the remaining allowance.",
    check:
      "A cheaper cached answer from a different tenant must never satisfy this request.",
  },
  "text-to-sql": {
    flow: [
      ["Question", "Extract the requested measure, time period and grouping."],
      [
        "SQL proposal",
        "Generate a query against the permitted reporting schema.",
      ],
      [
        "Policy check",
        "Inspect the parsed SQL with SQLGlot and apply query limits before database access.",
      ],
      [
        "Report",
        "Run with a read-only PostgreSQL role and map typed columns to a chart.",
      ],
    ],
    decision:
      "Separating query generation from execution gives the application a place to enforce access limits before the database sees a statement.",
    example: {
      measure: "revenue",
      groupBy: "region",
      from: "2026-01-01",
      until: "2026-04-01",
    },
    rule: "Include the first day of January and exclude the first day of April. Group the sum by region and return one row per region.",
    check:
      "A row dated April 1 must stay out of the first quarter. A query containing an extra statement must fail validation.",
  },
  "llm-evaluation": {
    flow: [
      [
        "Golden set",
        "Version the questions, expected answers and evaluation rules together.",
      ],
      [
        "Predictions",
        "Collect saved outputs or call the retrieval, agent and SQL services.",
      ],
      [
        "Scoring",
        "Apply reproducible metrics to each case and compare results with the baseline.",
      ],
      [
        "Release gate",
        "Use the verdict as a process exit code that continuous integration can enforce.",
      ],
    ],
    decision:
      "A single average can hide a critical regression. Separate checks let a failed approval rule block a release even when overall answer quality improves.",
    example: { suite: "approval", cases: 40, passed: 39, required: 40 },
    rule: "Compare passed cases with the required count. Return a failing exit status and identify the missed example for inspection.",
    check:
      "Running the same saved predictions against the same dataset version should reproduce the verdict.",
  },
  zoho: {
    flow: [
      [
        "Record entry",
        "Quick Create supplies missing related records while a salesperson edits a deal.",
      ],
      [
        "Field rules",
        "Check required fields and validation conditions against the proposed record.",
      ],
      [
        "Record save",
        "Persist valid changes and keep the user’s recent history current.",
      ],
      [
        "Rollup",
        "Process related changes asynchronously to update summaries on the parent account.",
      ],
    ],
    decision:
      "Validation belongs on the save path because the user can fix the input. Aggregating an account’s related deals can happen separately.",
    example: { deal: "D7", account: "A5", stage: "Won", amount: 750 },
    rule: "Validate the deal before committing it. Only a successful commit should contribute a change to the parent summary.",
    check:
      "A rejected save must leave both the deal and the parent total unchanged.",
  },
  "quick-create": {
    flow: [
      ["Lookup", "Preserve the open deal and identify the missing contact."],
      [
        "Layout",
        "Load the Quick Create fields and required rules for the selected contact layout.",
      ],
      [
        "Validation",
        "Reevaluate conditional fields after each selection and validate the complete record on save.",
      ],
      [
        "Return",
        "Insert the new contact ID into the original lookup and restore the unsaved deal.",
      ],
    ],
    decision:
      "A compact form is useful only when a person can finish the task inside it. Conditional requirements need to surface as the form changes.",
    example: {
      parent: "deal-draft-6",
      layout: "partner",
      country: "US",
      state: null,
    },
    rule: "For a layout that requires state for US contacts, reveal the missing field and keep the deal draft in place.",
    check:
      "Canceling the form should leave the draft intact and the contact lookup empty.",
  },
  upwin: {
    flow: [
      ["Activity", "Associate a pricing page visit with the right account."],
      [
        "CRM history",
        "Combine recent interactions with the account owner and last outreach.",
      ],
      [
        "Recommendation",
        "Explain why the visit matters and draft a possible follow-up.",
      ],
      [
        "Sales review",
        "Let the owner decide whether to contact the prospect and record the next step.",
      ],
    ],
    decision:
      "The sales rep needs a reason for the recommendation. Showing the underlying activity makes it easier to recognize a stale or irrelevant signal.",
    example: {
      account: "A4",
      signal: "pricing revisit",
      owner: null,
      lastMeetingDaysAgo: 2,
    },
    rule: "Route the recommendation to the manager for assignment. Hold the draft until a rep owns the account.",
    check:
      "Two visits in the same session should not produce duplicate messages.",
  },
  "ohio-healthcare": {
    flow: [
      ["Member request", "Record a request and the preferred way to respond."],
      ["Team queue", "Route it to the appropriate team for review."],
      [
        "Handoff",
        "Keep the current owner visible until a colleague accepts responsibility.",
      ],
      [
        "Follow-up",
        "Record the outcome and any remaining work for the next interaction.",
      ],
    ],
    decision:
      "A handoff can appear complete to the sender before the recipient sees it. Separating assignment from acceptance makes that gap visible.",
    example: {
      request: "R8",
      owner: "team-a",
      assignedTo: "team-b",
      accepted: false,
    },
    rule: "Keep the request on team A’s open list while it awaits acceptance by team B.",
    check:
      "If the recipient is unavailable, the request must remain visible to the originating team.",
  },
  nova: {
    flow: [
      [
        "Market inputs",
        "Collect filings, historical prices and economic indicators.",
      ],
      [
        "Research store",
        "Keep each source and its publication date available for later comparisons.",
      ],
      [
        "Analysis",
        "Combine fundamentals and valuation ratios with market and risk signals.",
      ],
      [
        "Simulation",
        "Apply constraints to a hypothetical position and retain the decision for review.",
      ],
    ],
    decision:
      "A historical simulation is misleading when later information leaks into the decision. Publication time determines which reports were available.",
    example: { symbol: "DEMO", asOf: "2026-05-01", filedOn: "2026-05-07" },
    rule: "Exclude the May 7 filing from the May 1 snapshot, even if its accounting period ended in March.",
    check:
      "Rebuilding an older snapshot after a backfill should still exclude information unavailable on that date.",
  },
  "nova-broadcast": {
    flow: [
      [
        "Scheduled intake",
        "Collect the market data and SEC filings for the publication window.",
      ],
      [
        "Research",
        "Score the candidates and prepare a summary for each selected symbol.",
      ],
      [
        "Edition",
        "Freeze the dated selection and make it searchable in the archive.",
      ],
      [
        "Delivery",
        "Send subscribers the published edition and reuse it for repeat visits.",
      ],
    ],
    decision:
      "Separating editorial content from delivery means a retry can send the same edition after market data has already changed.",
    example: { edition: "2026-04-07", subscriber: "S12", delivery: "pending" },
    rule: "Look up the published edition and delivery state by edition date and subscriber. Record successful delivery for that pair.",
    check:
      "A rerun after success should leave the archived content unchanged and skip this recipient.",
  },
  microbiome: {
    flow: [
      [
        "Research records",
        "Collect sample identifiers and cohort metadata from the research datasets.",
      ],
      [
        "Record linkage",
        "Normalize identifying fields and flag potential duplicates for review.",
      ],
      [
        "Quality checks",
        "Track missing fields, anomalous records and unresolved identifiers.",
      ],
      [
        "Research report",
        "Summarize quality flags with source references for reproducibility.",
      ],
    ],
    decision:
      "Retaining the original source identifiers lets a reviewer trace a quality flag back to the input record and check a proposed match.",
    example: {
      source: "cohort-a",
      sourceId: "R12",
      candidateIds: ["C8", "C9"],
    },
    rule: "Record both candidate identifiers for review. Keep the source reference without committing an uncertain match.",
    check:
      "An ambiguous record should remain visible in the quality report after a repeat import.",
  },
  bioinvision: {
    flow: [
      [
        "Image volume",
        "Open a scan with its spatial orientation and dimensions.",
      ],
      [
        "Processing",
        "Associate each processed view with the original volume and model version.",
      ],
      [
        "Browser viewer",
        "Load the requested plane and compare it with the corresponding source view.",
      ],
      [
        "Annotation",
        "Save the selected position relative to the scan so the next viewer can return to it.",
      ],
    ],
    decision:
      "A pixel on the screen moves as a researcher zooms. Keeping the annotation in volume coordinates preserves its location across views.",
    example: { volume: "V7", plane: "axial", slice: 24, voxel: [85, 110, 24] },
    rule: "Apply the viewer’s current transform to the saved position when drawing the marker. Keep the original coordinates unchanged.",
    check:
      "Switch planes, zoom and return to slice 24. The marker should still point to the same location.",
  },
  "scope-ai": {
    flow: [
      ["Inspection", "Start a report for a single property visit."],
      [
        "Evidence",
        "Associate an observation and photo with the specific room.",
      ],
      [
        "Draft",
        "Group findings by location and retain the references behind each description.",
      ],
      [
        "Review",
        "Let the inspector check the evidence and approve the report.",
      ],
    ],
    decision:
      "A draft can group similar observations for readability, but separate source references keep two rooms with similar damage distinguishable.",
    example: {
      inspection: "I5",
      room: "Kitchen",
      observation: "Ceiling stain",
      photo: "P4",
    },
    rule: "Attach P4 to the kitchen observation within I5. A report section should only use references from the selected inspection.",
    check:
      "If P4 is removed, flag the unsupported reference for review before export.",
  },
  "sec-gpt": {
    flow: [
      [
        "Question",
        "Identify the company, financial measure and target period.",
      ],
      [
        "EDGAR filings",
        "Select the relevant report by company, form and filing date.",
      ],
      [
        "Evidence",
        "Bring the source passage, units and period together for comparison.",
      ],
      [
        "Answer",
        "Return a concise explanation with references to the underlying reports.",
      ],
    ],
    decision:
      "The same metric can appear for three months and nine months in one report. Matching the period length matters as much as matching the label.",
    example: {
      metric: "Revenue",
      requestedMonths: 3,
      reportedMonths: 9,
      form: "10-Q",
    },
    rule: "Exclude the year-to-date value and look for a three-month figure with the same currency and units.",
    check:
      "If the filing has no comparable period, explain what is missing instead of computing a growth rate.",
  },
  fintrack: {
    flow: [
      [
        "Transaction",
        "Capture a purchase or refund with the date, currency and amount.",
      ],
      [
        "Category",
        "Associate the entry with a spending category and any related transaction.",
      ],
      ["Ledger", "Keep purchases and adjustments as distinct records."],
      [
        "Monthly view",
        "Aggregate the signed amounts for the selected month and category.",
      ],
    ],
    decision:
      "Recording a refund as a separate entry preserves the original purchase and makes a later statement easier to reconcile.",
    example: {
      category: "Groceries",
      currency: "USD",
      purchaseCents: 4800,
      refundCents: 1200,
    },
    rule: "Subtract the refund from the purchase in integer cents. Show $36.00 of net spending while retaining both entries.",
    check:
      "A refund posted the next month should appear on the date it posted, without rewriting the prior statement.",
  },
  intersection: {
    flow: [
      ["Registration", "Students submit an entry for a particular event."],
      ["Assignment", "An administrator assigns judges to the entry."],
      [
        "Evaluation",
        "Each assigned judge records an evaluation in the judging dashboard.",
      ],
      [
        "Results",
        "Administrators see outstanding reviews and completed scores together.",
      ],
    ],
    decision:
      "A project name can repeat at different events. The event, submission and judge together identify the evaluation being edited.",
    example: { event: "E2", submission: "S8", judge: "J7", score: 84 },
    rule: "Check the event assignment and store one evaluation for that judge and submission. A later edit updates the same evaluation.",
    check:
      "Submitting twice should leave the review count unchanged. A judge outside the assignment cannot replace the score.",
  },
  skilltrack: {
    flow: [
      [
        "Angular client",
        "Send the learner’s course selection through Spring Cloud Gateway.",
      ],
      [
        "Identity",
        "Resolve the authenticated learner before creating a membership.",
      ],
      [
        "Course service",
        "Look up the requested course by its stable identifier.",
      ],
      [
        "Enrollment",
        "Associate the learner and course, then return the membership to the client.",
      ],
    ],
    decision:
      "The course service owns catalog details. Enrollment only needs a stable reference to the course, so a title change cannot invalidate a membership.",
    example: { learner: "L19", course: "C42", membership: "active" },
    rule: "Use the learner and course as a unique pair. Return the existing active membership when the pair already exists.",
    check:
      "Two concurrent submissions should result in one enrollment and a consistent response to both requests.",
  },
  ecommerce: {
    flow: [
      ["Storefront", "Submit the Angular cart through Spring Cloud Gateway."],
      ["Customer service", "Resolve the customer placing the order."],
      [
        "Product service",
        "Validate the requested item and fetch its current catalog price.",
      ],
      [
        "Order service",
        "Store the confirmed line items in the order service’s MySQL database.",
      ],
    ],
    decision:
      "Separate databases keep services independent. Copying the accepted unit price onto the order preserves the purchase history when the catalog changes.",
    example: { order: "O6", sku: "B17", quantity: 3, unitCents: 1250 },
    rule: "Multiply the accepted unit price by the quantity to obtain a $37.50 subtotal. Save the quantity and price with the order.",
    check:
      "Changing the catalog price tomorrow must leave the original subtotal at $37.50.",
  },
};
