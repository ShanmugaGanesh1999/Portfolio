// These are teaching models. Routes, identifiers and operating policies are examples.
export const designDetails = {
  "cover-the-codebase": {
    goal: "Connect a learner’s training to engineering activity. Show progress and explain each point, even after a source corrects its history.",
    store:
      "Append source revisions to Bronze. Silver owns the account-to-learner mapping. Gold publishes adoption measures. PostgreSQL holds a ledger keyed by learner, source event and revision.",
    scale:
      "Partition imports by source and day. Recompute only the affected learner’s measures. The dashboard can lag ingestion, but its displayed total and history must agree.",
    recover:
      "Track unmatched accounts and reconcile the ledger against the latest eligible events. Replay quarantined rows after a reviewer resolves the identity.",
    api: "PUT /awards/training/completion-42",
    result: "200 · Adjustment −5, net award 15 points for L17",
    classes: [
      [
        "TrainingEvent",
        "source, event, revision, account",
        "resolveLearner()",
        "identifies",
      ],
      [
        "LearnerAward",
        "learner, event, points",
        "difference(newPoints)",
        "posts to",
      ],
      [
        "PointLedger",
        "learner, entries, balance",
        "appendOnce(revision, delta)",
      ],
    ],
    lock: "Lock the award row, compare source revisions, then append the adjustment and update the current award in one transaction. Discard older revisions.",
    cost: "One indexed award lookup and one append per correction. Rebuilding a balance reads all entries for that learner.",
    variant: "The account matches two learners",
    outcome:
      "Hold the event for identity review. Neither learner gets a ledger entry until the match is unique.",
  },
  "fish-furniture": {
    goal: "Let showroom staff promise delivery only when every outstanding line has a reserved unit. Keep warehouse receipts traceable to the sale.",
    store:
      "The order owns quantities and fulfillment status. Inventory records receipts by warehouse and receipt ID. An allocation joins one receipt to an order line.",
    scale:
      "Serialize allocations for the same stock item and warehouse. Different warehouses can receive stock independently. Generate documents from committed order snapshots.",
    recover:
      "Compare ready orders with their reserved quantities before dispatch. If the messaging worker fails, replay the pending notice against the saved order version.",
    api: "POST /orders/SO-42/receipts",
    result: "201 · One sofa reserved, one outstanding, delivery pending",
    classes: [
      [
        "Receipt",
        "receiptId, warehouse, sku, received",
        "availableUnits()",
        "supplies",
      ],
      [
        "Allocation",
        "receiptId, order, line, reserved",
        "reserve(quantity)",
        "updates",
      ],
      ["OrderLine", "order, line, ordered, reserved", "remaining(), ready()"],
    ],
    lock: "Insert the receipt once and lock the stock and order line together. Reserve the smaller of available stock and unfilled demand before committing.",
    cost: "A single receipt touches one line here. Checking readiness scans the order’s lines, independent of the size of the warehouse.",
    variant: "The second sofa arrives on a new receipt",
    outcome:
      "Reserve it against the remaining unit. Mark the order ready and queue one notice if every other line is ready.",
  },
  "s-stack": {
    goal: "Turn one specification into parallel tasks with a reviewable patch. Require evidence for the exact revision an engineer is about to approve.",
    store:
      "A specification has a revision history. Each task stores its dependencies and workspace. The evidence store indexes reports by revision, task and check name.",
    scale:
      "Run independent tasks concurrently in isolated workspaces. Cap active tasks per run and wait for prerequisites before scheduling dependent work.",
    recover:
      "Watch the oldest running task and missing checks. Expire a stalled worker’s lease and reassign only unfinished tasks. Keep prior reports for comparison.",
    api: "POST /specs/export-v2/revisions/r8/review",
    result: "409 · Checks belong to r7, review of r8 is pending",
    classes: [
      [
        "SpecRevision",
        "spec, revision, requiredChecks",
        "planTasks()",
        "schedules",
      ],
      [
        "AgentTask",
        "taskId, revision, dependencies",
        "attachReport(checksFor)",
        "submits to",
      ],
      ["ReviewGate", "revision, checks, approval", "canApprove()"],
    ],
    lock: "Compare the reviewed revision with the current head again when saving approval. A successful check for a superseded patch stays in history.",
    cost: "A dependency traversal visits each task and dependency once. Review compares one report per required check.",
    variant: "All required checks now pass on r8",
    outcome:
      "Open r8 for human review and display its evidence. The approval stays pending until the reviewer accepts that revision.",
  },
  "guarded-agent": {
    goal: "Let a support agent inspect a ticket and draft an action. Give an authorized reviewer control over the exact change that reaches the ticket store.",
    store:
      "A graph checkpoint holds the ticket reference and proposal ID. The proposal store freezes the action and ticket version. A separate decision record identifies the reviewer.",
    scale:
      "Suspend the workflow at the approval boundary so waiting consumes no worker slot. Resume independent tickets in parallel while serializing writes per ticket.",
    recover:
      "Track approvals without an execution result. On restart, read the outcome before resuming a checkpoint. Expire abandoned proposals and keep the decision history.",
    api: "POST /proposals/P5/decisions",
    result: "200 · T17 closed, execution recorded for P5",
    classes: [
      [
        "ActionProposal",
        "proposal, ticket, action, version",
        "matches(ticket)",
        "requires",
      ],
      [
        "Approval",
        "proposal, reviewer, decision",
        "authorize(action)",
        "permits",
      ],
      ["TicketWriter", "ticket, version, executionId", "closeOnce(proposal)"],
    ],
    lock: "Require the reviewer’s permission and a matching ticket version at commit time. Enforce one execution per proposal, even if two resume requests arrive together.",
    cost: "One proposal lookup plus a conditional ticket update. Waiting adds a checkpoint per open approval.",
    variant: "A teammate edits T17 before approval",
    outcome:
      "Reject the stale version. Show the updated ticket and request a new proposal before allowing a close.",
  },
  "code-review-agent": {
    goal: "Review pull requests as commits arrive. Preserve feedback on earlier revisions and make the merge check describe the current head.",
    store:
      "The webhook inbox deduplicates delivery IDs. A review run belongs to a repository, pull request and commit. Findings store a file path, line and rule.",
    scale:
      "Queue work by repository, skip superseded pending runs and split large changes by file. Required checks must report incomplete coverage explicitly.",
    recover:
      "Track queue age and runs without a terminal check. Reconcile open pull requests with their latest heads and reschedule missing reviews.",
    api: "PUT /pull-requests/81/reviews/a17",
    result: "200 · Feedback saved on a17, b20 still needs review",
    classes: [
      [
        "PullRequest",
        "repository, pullRequest, head",
        "isCurrent(commit)",
        "owns",
      ],
      [
        "ReviewRun",
        "reviewedCommit, findings, coverage",
        "addFinding(path, rule)",
        "reports to",
      ],
      ["MergeCheck", "head, requiredRules, status", "publish(commit)"],
    ],
    lock: "Deduplicate findings by commit, path, line and rule. Publish a check only to the commit that was actually reviewed, even if the branch advances.",
    cost: "Diff processing grows with changed lines. Matching a finished run to its head needs one revision comparison.",
    variant: "The new head passes with one advisory comment",
    outcome:
      "Publish a passing check for b20 and retain the advisory comment. Only required failures block the merge.",
  },
  "hybrid-rag": {
    goal: "Answer a question from documents the requester may read. Attach each claim to a retrievable passage or say that the evidence is insufficient.",
    store:
      "Store immutable passage IDs with tenant, document version and permissions. The lexical index and embedding index point to the same passage IDs.",
    scale:
      "Run both searches in parallel with the tenant filter applied first. Fuse their top results by reciprocal rank and send only the highest ranked passages to the model.",
    recover:
      "Measure empty searches, missing citations and index version drift. Exclude withdrawn passages immediately, then rebuild the affected index entries.",
    api: "POST /answers",
    result: "200 · Unsupported citation C3, answer withheld",
    classes: [
      ["PassageSearch", "tenant, query, permissions", "searchBoth()", "feeds"],
      ["RankFusion", "lexicalRanks, vectorRanks", "mergeById()", "supplies"],
      ["CitationCheck", "passages, citations", "verifyEvidence()"],
    ],
    lock: "Pin a document version during retrieval and recheck access before display. Reject an answer if any citation falls outside the allowed set. Passage membership alone cannot establish factual support.",
    cost: "Two lists of k hits require at most 2k map entries. Sorting merged hits costs O(k log k). Set membership takes one lookup per citation.",
    variant: "The answer cites C1 and C2",
    outcome:
      "Check both passages against current permissions and the claims they support. If both still match, display the answer with its source excerpts.",
  },
  "jira-mcp": {
    goal: "Connect a GitHub change to the right Jira issue. Let the developer resolve ambiguous matches and confirm an available transition.",
    store:
      "Store candidate keys with the repository, pull request and head revision. Keep a confirmation record with the selected key, developer and expected Jira state.",
    scale:
      "Cache issue summaries briefly per authorized user. Fetch allowed transitions at confirmation time. Queue writes per issue to avoid racing other updates.",
    recover:
      "Track unresolved matches and uncertain writes. After a timeout read the current issue history before retrying the transition.",
    api: "POST /changes/73/transition",
    result: "409 · Choose APP-13 or APP-14 before proceeding",
    classes: [
      [
        "ChangeContext",
        "pullRequest, revision, branch",
        "findCandidates()",
        "creates",
      ],
      [
        "IssueChoice",
        "candidates, confirmedIssue",
        "confirm(key)",
        "authorizes",
      ],
      ["TransitionTool", "issueKey, expectedState, actor", "applyIfAllowed()"],
    ],
    lock: "Bind confirmation to the current revision and actor. Check Jira permissions again and record the transition ID so repeated tool calls return the same result.",
    cost: "Candidate extraction scans the change text once. Confirmation needs a membership check followed by a Jira state lookup.",
    variant: "The developer selects APP-14",
    outcome:
      "Refresh APP-14’s available transitions. Apply the requested change if still allowed and leave APP-13 untouched.",
  },
  "llm-gateway": {
    goal: "Give applications one model interface while enforcing tenant policies, spend limits and usage accounting across providers.",
    store:
      "A policy version defines the permitted model group. The budget ledger separates reservations from settled charges. Cache keys include tenant, policy and request fingerprint.",
    scale:
      "Use a shared counter per tenant and budget window. Route independent tenants concurrently. Bound provider retries by the original request deadline and allowance.",
    recover:
      "Reconcile outstanding reservations against provider usage. Track rejected requests and latency by route. Treat an unknown billable outcome as pending.",
    api: "POST /completions",
    result: "429 · Estimate exceeds available budget by 4 cents",
    classes: [
      [
        "RoutingPolicy",
        "tenant, group, allowedModels",
        "selectRoute()",
        "checks",
      ],
      [
        "BudgetWindow",
        "tenant, remainingCents, reserved",
        "reserve(estimatedCents)",
        "funds",
      ],
      ["UsageEntry", "requestId, provider, billedCents", "settle(actualCost)"],
    ],
    lock: "Reserve the maximum estimated cost with a conditional debit before dispatch. Settle once per request ID and release only the unused amount.",
    cost: "Selection scans the eligible routes. Each dispatched request needs one reservation and one settlement, regardless of response length.",
    variant: "An allowed route costs at most 6 cents",
    outcome:
      "Reserve 6 of the 8 cents. If usage totals 5 cents, release 1 cent and finish with 3 cents available.",
  },
  "text-to-sql": {
    goal: "Translate a reporting question into an approved read and a chart-ready result. Preserve the intended metric, grouping and time window.",
    store:
      "The semantic catalog maps approved measure names to expressions. A report stores the catalog version, selected dimensions and date bounds. Database permissions limit visible rows.",
    scale:
      "Push aggregation into the reporting database. Restrict scanned dates, returned rows and execution time. Run reports in a pool separate from transactional traffic.",
    recover:
      "Record rejection reasons and query duration without storing raw result rows. Cancel an overlong read and suggest a smaller range.",
    api: "POST /reports",
    result: "200 · Revenue by region for January through March 2026",
    classes: [
      [
        "ReportSpec",
        "measure, groupBy, from, until",
        "resolveMetric()",
        "constrains",
      ],
      [
        "QueryPolicy",
        "allowedViews, dimensions, rowLimit",
        "validateTree()",
        "permits",
      ],
      ["ReportRunner", "parameters, timeout, readRole", "aggregate()"],
    ],
    lock: "Validate a single read against the approved syntax tree and bind parameters separately. Execute in a read-only snapshot under the requester’s access policy.",
    cost: "Validation visits each syntax node. With hash aggregation, the database scans matching rows and keeps one running sum per region.",
    variant: "The requested dimension is outside the catalog",
    outcome:
      "Return a validation error before execution. Offer approved dimensions for revenue and leave the reporting pool idle.",
  },
  "llm-evaluation": {
    goal: "Compare a model or prompt revision with a saved baseline. Show which examples changed and block releases when a required behavior regresses.",
    store:
      "Version the case set, expected outcomes and scoring rules. Store predictions by run and case ID. Record the baseline revision alongside the final verdict.",
    scale:
      "Split prediction jobs by case and cap concurrency per provider. Score saved outputs independently so changing a scoring rule need not trigger new predictions.",
    recover:
      "Track missing predictions separately from incorrect answers. Resume only missing cases and keep an incomplete suite from passing.",
    api: "POST /runs/approval/verdict",
    result: "200 · 39 of 40 passed, release blocked",
    classes: [
      [
        "EvalSuite",
        "suite, version, cases, required",
        "loadCases()",
        "defines",
      ],
      [
        "CaseScore",
        "caseId, prediction, expected",
        "compare()",
        "counts toward",
      ],
      ["ReleaseGate", "passed, required, missing", "verdict()"],
    ],
    lock: "Upsert one score per run, case and scorer version. Freeze the run manifest before calculating the verdict so late predictions cannot silently rewrite a release.",
    cost: "A complete verdict visits each case once. Summary counts use constant space while saved evidence grows with the number of cases.",
    variant: "The failed case passes in a new run",
    outcome:
      "If all 40 cases are present and pass, allow the new release. Preserve the previous run’s failure for comparison.",
  },
  zoho: {
    goal: "Let a salesperson create related records, validate a deal, apply tax rules and navigate back to recent work. Keep account totals in sync with saved deals.",
    store:
      "The CRM record store owns deals and layout versions. A transactional outbox captures committed changes. Account rollups and per-user recent lists have separate read models.",
    scale:
      "Apply field checks during the save. Partition rollup work by account and recent activity by user. A busy account can delay its own total without slowing unrelated saves.",
    recover:
      "Track the oldest unprocessed change. Rebuild a mismatched parent total from its committed deals and compare the rebuilt value with the displayed total.",
    api: "PUT /deals/D7",
    result: "200 · D7 saved, A5 queued for an updated total",
    classes: [
      [
        "DealDraft",
        "deal, account, stage, amount",
        "validate(layout)",
        "produces",
      ],
      [
        "DealChange",
        "deal, version, oldAmount, newAmount",
        "contribution()",
        "updates",
      ],
      ["AccountRollup", "account, total, appliedVersions", "applyOnce(change)"],
    ],
    lock: "Commit the deal version and outbox entry together. The consumer applies each version once and computes the difference between prior and current eligible amounts.",
    cost: "Save time depends on the active field rules. A sum changes by one delta, while a rebuild scans all deals for the account.",
    variant: "An existing won deal changes from 500 to 750",
    outcome:
      "Add 250 to A5. The saved deal now shows 750 and replaying its change leaves the account total unchanged.",
  },
  "quick-create": {
    goal: "Create a related contact inside a lookup and return its ID to the open deal. Preserve unsaved changes when validation fails or the user cancels.",
    store:
      "The browser owns the unsaved parent draft. The layout service supplies versioned field requirements. The contact service owns saved contacts and creation tokens.",
    scale:
      "Cache layout metadata per organization, role and version. Reevaluate only fields affected by a changed input. Run the full server validation before creating a record.",
    recover:
      "Track repeated validation failures by field. If the layout changes mid-entry, refresh the rules and keep compatible values and the parent draft.",
    api: "POST /contacts/quick-create",
    result: "422 · State required, deal-draft-6 remains open",
    classes: [
      ["LookupDraft", "parent, field, selection", "attach(contactId)", "opens"],
      [
        "ContactForm",
        "layout, country, state",
        "requiredFields()",
        "submits to",
      ],
      ["ContactService", "token, layoutVersion, contactId", "createOnce()"],
    ],
    lock: "Use a creation token for repeat submits. Attach the resulting ID only if the same parent draft and lookup are still active when the response arrives.",
    cost: "An edit visits the dependent field rules. Final validation scans the active layout once.",
    variant: "The user enters Ohio and submits twice",
    outcome:
      "Create one contact, return its ID to both requests and select it in the original draft. The deal still awaits its own save.",
  },
  upwin: {
    goal: "Prioritize sales follow-ups using recent activity and CRM history. Show the triggering evidence and let a responsible rep decide whether to act.",
    store:
      "The activity log groups visits by account and session. A recommendation references those events, the latest meeting and the ownership version used to prepare it.",
    scale:
      "Aggregate repeated visits before scoring. Refresh only affected accounts. Rank pending recommendations per rep so the inbox can load a page at a time.",
    recover:
      "Measure unassigned recommendations and stale drafts. Recheck meeting history before review and retire suggestions superseded by newer contact.",
    api: "POST /accounts/A4/recommendations",
    result: "202 · Pricing interest recorded, waiting for an owner",
    classes: [
      [
        "ActivitySession",
        "account, sessionId, signal",
        "mergeVisits()",
        "informs",
      ],
      [
        "Recommendation",
        "account, lastMeetingDaysAgo, reason",
        "prioritize()",
        "enters",
      ],
      ["ReviewQueue", "owner, assignmentVersion, status", "routeForReview()"],
    ],
    lock: "Upsert one recommendation for each session and signal. Compare the current owner with the draft’s assignment before exposing an action to the rep.",
    cost: "Scoring reads the account summary and new session events. Keeping the best k of n candidates takes O(n log k) time.",
    variant: "A manager assigns A4 to a rep",
    outcome:
      "Move the existing recommendation to that rep’s queue with the pricing visit and recent meeting visible. Wait for review before outreach.",
  },
  "ohio-healthcare": {
    goal: "Keep each member request visible to an accountable team throughout a handoff. Make unaccepted transfers easy to find without exposing unrelated member details.",
    store:
      "A request has one current owner. A transfer stores the proposed recipient, state and version. An access-controlled history records ownership changes.",
    scale:
      "Index open requests by team and status. Page the queue by last update. Notifications may arrive later, but the ownership change must be atomic.",
    recover:
      "Monitor the age of pending transfers. Flag overdue requests to the owning team and regenerate missing notifications from the transfer history.",
    api: "POST /requests/R8/transfers",
    result: "202 · Team B invited, team A remains responsible",
    classes: [
      ["MemberRequest", "request, owner, version", "isOwnedBy(team)", "opens"],
      [
        "Transfer",
        "assignedTo, accepted, expiresAt",
        "accept(actor)",
        "records",
      ],
      ["OwnershipEvent", "request, previousTeam, newTeam", "append()"],
    ],
    lock: "Verify the accepting user belongs to the intended team. Compare the request version and change the owner, transfer status and audit entry together.",
    cost: "Each acceptance updates a fixed number of records. A team queue reads one indexed page of open requests.",
    variant: "Team B accepts after the request was reassigned",
    outcome:
      "Reject the stale transfer and reload the current team assignment. Preserve the intervening handoff in the history.",
  },
  nova: {
    goal: "Reconstruct exactly what information an analyst could see at a chosen instant. Let a saved simulation replay the same inputs later.",
    store:
      "Keep each filing revision with its reporting period and public availability time. A snapshot manifest pins source versions, symbols and a cutoff instant.",
    scale:
      "Partition observations by symbol and time. Build reusable snapshots for common cutoffs and share immutable inputs across simulation runs.",
    recover:
      "Count inputs with missing publication times and exclude them until resolved. Verify a replay by comparing its manifest hash with the original.",
    api: "GET /snapshots/DEMO?asOf=2026-05-01",
    result: "200 · May 7 filing excluded from the May 1 view",
    classes: [
      [
        "FilingVersion",
        "symbol, periodEnd, filedOn, version",
        "availableAt(asOf)",
        "enters",
      ],
      ["ResearchSnapshot", "asOf, versionIds, hash", "freeze()", "feeds"],
      ["SimulationRun", "snapshotId, strategyVersion", "replay()"],
    ],
    lock: "Publish the manifest only after all its references resolve. Backfills append new versions and leave manifests for prior runs unchanged.",
    cost: "A time index locates the cutoff in logarithmic time per symbol. Materializing the snapshot reads each selected version once.",
    variant: "A new snapshot is requested on May 8",
    outcome:
      "Include the filing published May 7 if it is the latest eligible version. The saved May 1 simulation keeps its original inputs.",
  },
  "nova-broadcast": {
    goal: "Publish five research selections per market day. Deliver the same edition to eligible readers and keep a stable archive for later reference.",
    store:
      "An edition freezes the five selections and content hash under a market date. A delivery record links that edition to a subscriber and provider receipt.",
    scale:
      "Build the edition once, then fan out small delivery jobs in batches. Throttle sends to the provider’s capacity and check subscription status immediately before sending.",
    recover:
      "Compare the eligible audience with confirmed receipts. Reconcile sends with uncertain outcomes through the provider before retrying any missing delivery.",
    api: "PUT /editions/2026-04-07/deliveries/S12",
    result: "200 · One confirmed delivery for S12 on April 7",
    classes: [
      ["Edition", "edition, selections, contentHash", "publish()", "creates"],
      ["Delivery", "subscriber, edition, status", "claim()", "tracks"],
      ["SendReceipt", "deliveryKey, providerId", "confirm()"],
    ],
    lock: "Use a unique edition and subscriber pair. Lease a pending row to one worker and pass the same idempotency key to a provider that supports it.",
    cost: "Preparing the issue is independent of readership. Delivery and receipt storage grow linearly with the number of subscribers.",
    variant: "S12 unsubscribes while the job is queued",
    outcome:
      "Mark the delivery skipped before dispatch. Other readers still receive the frozen edition and the archive stays intact.",
  },
  microbiome: {
    goal: "Help reviewers trace ambiguous metadata back to its source. Distinguish confirmed links from open questions and make repeat imports reproducible.",
    store:
      "A source record retains the collection, external ID and import version. A review item holds candidate identifiers. A decision records the chosen reference and reviewer.",
    scale:
      "Partition metadata by collection. Index external IDs and process only changed rows. Keep large source files outside the interactive review path.",
    recover:
      "Track unresolved counts by import version. Rebuild the report from saved decisions and compare totals with the source manifest before publishing.",
    api: "PUT /collections/cohort-a/records/R12",
    result: "202 · C8 and C9 retained for review, no confirmed link",
    classes: [
      ["SourceReference", "source, sourceId, version", "identify()", "opens"],
      [
        "LinkReview",
        "candidateIds, status, reviewer",
        "recordDecision()",
        "informs",
      ],
      ["QualityReport", "importId, openItems", "countUnresolved()"],
    ],
    lock: "Keep one review item per source reference and version. Accept a decision only against the version shown to the reviewer. Preserve prior decisions when the source changes.",
    cost: "Looking up a source uses its composite index. Displaying a review item reads one entry per candidate ID.",
    variant: "A reviewer confirms C8",
    outcome:
      "Record the reviewer’s decision against R12. Close the open item and retain the original candidates in the review history.",
  },
  bioinvision: {
    goal: "Let researchers navigate a large image volume and revisit annotations across different planes, zoom levels and sessions.",
    store:
      "A volume manifest fixes dimensions, orientation and version. A tile cache stores display data by level and slice. Each annotation references the original volume and voxel.",
    scale:
      "Fetch visible tiles first and prefetch only adjacent slices. Cancel outdated view requests on fast navigation and evict least recently used tiles to bound memory.",
    recover:
      "Track missing tiles and discarded responses. A failed tile can be fetched again independently. Keep the annotation layer bound to the active volume version.",
    api: "POST /volumes/V7/annotations",
    result: "201 · Marker saved at voxel (85, 110, 24)",
    classes: [
      [
        "VolumeView",
        "volume, plane, slice, zoom",
        "visibleBounds()",
        "configures",
      ],
      [
        "ViewTransform",
        "orientation, spacing, offset",
        "toVoxel(), toScreen()",
        "positions",
      ],
      ["Annotation", "volume, voxel, version", "project(view)"],
    ],
    lock: "Tag tile responses with the view revision and discard stale responses. Use an expected annotation version to avoid silently replacing a collaborator’s edit.",
    cost: "Each point uses a fixed-size coordinate transform. Rendering work grows with visible tiles and visible markers.",
    variant: "The viewer advances to axial slice 25",
    outcome:
      "Hide the slice-24 marker in a single-slice view. Returning to slice 24 projects it from its original voxel again.",
  },
  "scope-ai": {
    goal: "Turn room-by-room inspection notes into a reviewable draft. Let the inspector trace each observation to its original photo before export.",
    store:
      "An inspection owns rooms and photos. Each observation holds evidence references. A draft section keeps the observation IDs and revision used to generate it.",
    scale:
      "Process independent rooms in parallel. Cache drafts by evidence revision and regenerate only affected sections after an edit.",
    recover:
      "Track unresolved references and blocked exports. Rebuild a section from the latest observations and require review when its supporting evidence changes.",
    api: "POST /inspections/I5/observations",
    result: "201 · Kitchen observation linked to P4, draft awaiting review",
    classes: [
      ["Inspection", "inspection, roomIds, photoIds", "owns(photo)", "groups"],
      [
        "Observation",
        "room, observation, photo",
        "checkEvidence()",
        "supports",
      ],
      [
        "ReportSection",
        "observationIds, revision, approval",
        "readyToExport()",
      ],
    ],
    lock: "Bind approval to an evidence revision. Recheck every reference at export time and invalidate approval if a photo was removed or reassigned.",
    cost: "With photo IDs indexed by inspection, a final check requires one lookup per evidence reference.",
    variant: "The same stain appears in a second room",
    outcome:
      "Keep separate observations for the two rooms. Each section must use its own evidence even when the descriptions match.",
  },
  "sec-gpt": {
    goal: "Answer a filing question with a traceable figure and period. Distinguish quarter-only values from cumulative values and display the specific filing used.",
    store:
      "Index each fact by issuer, filing accession, concept, unit and reporting interval. Retain its source location and filing date alongside the normalized value.",
    scale:
      "Parse a filing once and reuse its fact index. Narrow candidates by issuer and metric before ranking passages. Version the index when an amendment arrives.",
    recover:
      "Monitor unmatched periods and missing source locations. If a source cannot be checked, return the unresolved metric and period to the reader.",
    api: "POST /filings/compare",
    result: "200 · Nine-month figure excluded, three-month figure needed",
    classes: [
      [
        "MetricRequest",
        "metric, requestedMonths, currency",
        "matchesPeriod(fact)",
        "filters",
      ],
      [
        "FilingFact",
        "form, reportedMonths, unit, accession",
        "sourceLocation()",
        "supports",
      ],
      ["SourcedAnswer", "factIds, period, missing", "canCompare()"],
    ],
    lock: "Pin the accession for each cited value during the request. When an amendment arrives, refresh affected comparisons without changing prior citations.",
    cost: "An indexed range lookup returns candidate facts. Period and unit checks scan that candidate set once.",
    variant: "A matching three-month value is available",
    outcome:
      "Cite the quarter-specific figure with its period and filing. Calculate growth only if the comparison quarter also matches in scope and units.",
  },
  fintrack: {
    goal: "Show monthly spending by category while preserving individual purchases, refunds and posting dates. Keep totals separate by currency.",
    store:
      "An account ledger stores signed amounts in integer minor units with transaction IDs and posting dates. Category totals are indexed by account, month and currency.",
    scale:
      "Maintain a summary for each changed month. Read the summary for the chart and page through the underlying ledger for detail.",
    recover:
      "Recalculate a month from the ledger when totals disagree. Compare imported transaction counts and amounts against the statement before marking it reconciled.",
    api: "GET /spending/monthly?category=Groceries&currency=USD",
    result: "200 · $48.00 spent, $12.00 refunded, $36.00 net",
    classes: [
      [
        "LedgerEntry",
        "entryId, currency, amountCents, posted",
        "signedAmount()",
        "contributes to",
      ],
      [
        "CategoryTotal",
        "category, month, currency, netCents",
        "apply(entry)",
        "feeds",
      ],
      ["MonthlyView", "account, month, totals", "groupByCurrency()"],
    ],
    lock: "Use one import ID per account and external transaction. Commit a new entry and its summary change together. A recategorization adjusts both category totals.",
    cost: "One posted entry updates one monthly bucket. Reconciliation scans that month’s entries once.",
    variant: "A $5 refund posts in the following month",
    outcome:
      "Keep the original month at $36 net. Add a separate −$5 groceries entry in the following month.",
  },
  intersection: {
    goal: "Route submissions to assigned judges, let reviewers revise scores and publish results only when the required reviews are complete.",
    store:
      "Registration links a participant to an event. Assignments join judges and submissions inside that event. Evaluations use the same three IDs plus a revision.",
    scale:
      "Partition by event. Build judge queues from an assignment index and maintain per-submission score totals to avoid scanning every evaluation on each dashboard read.",
    recover:
      "Track missing evaluations against the assignment list. Recompute final scores from the locked review set and compare them with the dashboard before publication.",
    api: "PUT /events/E2/submissions/S8/evaluations/J7",
    result: "200 · J7 recorded 84 for S8, one evaluation counted",
    classes: [
      ["Assignment", "event, submission, judge", "permits(actor)", "allows"],
      [
        "Evaluation",
        "score, revision, submittedAt",
        "revise(score)",
        "contributes to",
      ],
      ["Result", "scoreSum, judgeCount, locked", "average()"],
    ],
    lock: "Check the authenticated judge and event state in the same transaction as the score update. Reject stale edits and prevent writes after judging closes.",
    cost: "An edit updates the total by the score difference. Final ranking sorts n submission averages in O(n log n) time.",
    variant: "J7 changes 84 to 90 before judging closes",
    outcome:
      "Increase the score sum by 6. Keep the judge count unchanged and refresh the average.",
  },
  skilltrack: {
    goal: "Authenticate a learner, show available courses and return a stable membership after enrollment, even if the client retries.",
    store:
      "Identity owns the learner ID. The catalog owns the course ID and open status. Enrollment stores one membership per learner and course with its current state.",
    scale:
      "Cache the public catalog separately from learner-specific memberships. Index memberships by learner for dashboard reads. Validate course availability before adding a new member.",
    recover:
      "Monitor enrollment conflicts and unavailable catalog reads. If confirmation times out, look up the learner and course pair before attempting another insert.",
    api: "PUT /me/enrollments/C42",
    result: "200 · L19 already has an active membership in C42",
    classes: [
      ["LearnerIdentity", "learner, roles", "canEnroll()", "requests"],
      ["Course", "course, open, version", "acceptingMembers()", "defines"],
      ["Membership", "learner, course, membership", "activateOnce()"],
    ],
    lock: "Resolve the learner from the authenticated session. Enforce a unique learner and course pair in storage and return the winning row when concurrent inserts collide.",
    cost: "A composite index handles the membership lookup. Loading a learner’s dashboard reads only that learner’s enrollments.",
    variant: "A first-time learner requests a closed course",
    outcome:
      "Return a closed-course response and create no membership. Existing members retain their prior enrollment history.",
  },
  ecommerce: {
    goal: "Turn a validated basket into an order whose prices can be explained later. Keep the customer’s order history readable during catalog changes.",
    store:
      "Customer and product services own their records. The order store keeps a customer reference, immutable price snapshots, quantities and a checkout token.",
    scale:
      "Batch catalog requests for distinct items. Commit the accepted lines in one order transaction and serve history from saved orders without a catalog lookup.",
    recover:
      "Monitor checkouts without a final order. After a timeout, resolve the original checkout token and return the committed order before retrying submission.",
    api: "POST /orders",
    result: "201 · O6 contains three B17 units at $12.50 each, subtotal $37.50",
    classes: [
      [
        "CatalogQuote",
        "sku, unitCents, version, expiresAt",
        "validAt(time)",
        "prices",
      ],
      ["OrderLine", "sku, quantity, unitCents", "subtotal()", "belongs to"],
      ["Order", "order, customerId, lines, token", "totalCents()"],
    ],
    lock: "Use a server-issued price quote and require positive quantities. Commit one order per customer and checkout token. Ask for confirmation if the quote expires before acceptance.",
    cost: "For n order lines, computing totals takes O(n) time and saving the price snapshot needs O(n) storage.",
    variant: "The quoted price expires before checkout",
    outcome:
      "Return a refreshed quote for confirmation. Create no order at the changed price until the customer accepts it.",
  },
};
