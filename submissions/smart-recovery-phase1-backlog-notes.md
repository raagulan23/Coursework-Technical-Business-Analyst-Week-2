# Smart-Recovery Phase 1: Backlog Notes

Backlog: 17 stories in 6 epics, imported into Jira. The CSV export from the board is [Jira_SR1.csv](./Jira_SR1.csv).
Jira board: [Smart-Recovery-Phase-1 (SR1)](https://sigmalabs-c27.atlassian.net/jira/software/c/projects/SR1/list?jql=project+%3D+SR1+ORDER+BY+cf%5B10019%5D+ASC) (coach invited).
Scope and IDs: [phase-1-scope.md](./phase-1-scope.md). Workflow: [smart-recovery-phase1-to-be-outcomes.md](./smart-recovery-phase1-to-be-outcomes.md).

## How to read the CSV

- **Priority** is Jira's field (High, Medium, Low). **Backlog priority** is P1, P2 or P3. P1 = High, P2 = Medium, P3 = Low.
- **Estimate** is in story points (1, 2, 3, 5, 8). 8 is the largest allowed. Only DAT-01 is an 8, because it is the riskiest story and everything depends on it. Nothing is above 8.
- Every story carries its To-Be step, lane, component, external dependency, scope ID (C-ID), MoSCoW and Week 1 opportunity link. The first line of each Jira description repeats the scope ID, Must/Should, priority and points.
- Should items (C3b, C4b, C6) carry the label `first-to-drop`. Labels also hold the C-ID and the P-level.
- Three stories were folded into larger ones, because they are rules on a bigger story and not stories of their own: suppression rules for paid and closed cases sit in REM-01, the hand-off pause and the maximum hold sit in RTE-02 (it adds the pause check to the reminder service when it lands, and tests that REM-01 reminders and REM-03 retries stop), and the plan-request exit is a reason code in RTE-01.

## Epics and the Phase 1 scope

The six epics follow the areas the challenge suggests. Two are deliberately narrower than their names because of Phase 1 scope decisions:

- **Staff access and case checks:** customer login and identity verification are excluded. The epic holds rep access and the failed-verification exception.
- **Promise-to-pay:** customer-led capture and payment-plan selection are excluded. A plan request is only logged and routed, as a reason code in RTE-01.

## Capacity and sizing

Assumption (no confirmed velocity): about two weeks, junior team. Sizes are relative effort and are mine, for Priya to review.

| Priority | Stories | Points |
|---|---|---|
| P1 (foundation and highest value) | 8 | 36 |
| P2 (exception paths and reporting) | 6 | 16 |
| **Must total (P1 + P2)** | **14** | **52** |
| P3 (Should, first to drop) | 3 | 13 |

The scope document sized the five Must capabilities at roughly 17 points on the same scale. The Must total is about 3 times that. The growth is explained, not hidden:

| Source | Scope size | Stories | Points |
|---|---|---|---|
| Data and access foundation (not sized in scope) | none | DAT-01, ACC-01 | 11 |
| C1 reminders | S-M | REM-01, REM-03 | 8 |
| C2 promise capture | M | PRO-01, PRO-02, PRO-03 | 10 |
| C3a statuses | S | STA-01 | 2 |
| C4a audit and exception log | S-M | AUD-01, REP-01, EXC-01 | 8 |
| C5 hand-off | S (now L) | RTE-01, RTE-02, RTE-03 | 13 |

C5 grew most because Gareth and Daniel added the contact pause, the max-hold, the reason-code split and fraud, and Gareth then added close and hand-back (RTE-03, split out of RTE-02 at Priya's suggestion so each story stays testable). The foundation (the side-store fallback and role access) was implied in the scope but not sized.

**This may not fit in two weeks.** If capacity is below 52 points, build in priority order (P1, then P2) and agree the cut with Priya. The cut order is: REP-02 (live manager view), then MSG-01 (customer message), then SUM-01 (history summary), then the payment-status pre-fill in PRO-03. REP-02 goes first because the weekly summary already gives the observability. MSG-01 goes second because it needs an external channel and compliance approval. SUM-01 goes last because it saves re-checking, and REM-01 already shows status and next step. After those, nothing in the Must set can be cut without breaking the To-Be: the exception paths are required, and the rest are foundations. So the Musts are not guaranteed, and the deck must say so under delivery confidence. REP-01 is protected as the only observability in the Must set and the R3 mitigation.

**Biggest delivery risk: DAT-01 (8 points).** It is the top of the scale, everything depends on it, and it carries the A1 side-store fallback and the sync-failure rule.

### Points by epic

| Epic | Stories | Must | Should | Total |
|---|---|---|---|---|
| Staff access and case checks | ACC-01, EXC-01 | 5 | 0 | 5 |
| Account visibility and reminders | STA-01, REM-01, SUM-01 | 7 | 5 | 12 |
| Promise-to-pay | PRO-01, PRO-02, PRO-03 | 10 | 0 | 10 |
| Routing and exception handling | REM-03, RTE-01, RTE-02, RTE-03 | 16 | 0 | 16 |
| Reporting and audit trail | AUD-01, REP-01, REP-02 | 6 | 5 | 11 |
| Non-functional needs and customer messaging | DAT-01, MSG-01 | 8 | 3 | 11 |
| **Total** | **17 stories** | **52** | **13** | **65** |

## Prioritisation note

The order follows three things: dependencies, the Week 1 value ranking and adoption risk.

- **Foundations first (P1).** DAT-01 (data store with the legacy-database fallback), ACC-01 (named users), STA-01 (one status list) and AUD-01 (audit trail) come first because almost every other story depends on them. They also protect against the main delivery risk (A1) and give Daniel the audit he asked for from the start.
- **Highest-value capabilities next (P1).** REM-01 (reminders, OPP-02, ranked first) and PRO-01 (promise capture, OPP-04, Gareth's priority) follow, because they fix the biggest Week 1 leaks: 14% missed follow-ups, 14.8% blank follow-up dates, and 25.2% of activities logged in spreadsheets.
- **Safe routing before the rest (P1).** RTE-01 and RTE-02 sit in P1 despite being later in the workflow, because a hand-off must exist and must pause contact before any flagged customer can be chased. This is the conduct risk Daniel raised.
- **Exception paths and reporting (P2).** Retries, close and hand-back, amendments, due-date outcomes, failed verification and the weekly summary build on the foundations. The weekly summary is the mitigation for R3 (team leaders ignoring the log), so it comes before the Should items.
- **Should items last (P3).** The next-step summary, the customer message and the manager dashboard are the first to drop, in that order of keeping (the dashboard goes first). They add value but nothing in the Must set depends on them.
- **Adoption risk.** The P1 set is built to avoid the Week 1 failure modes: a short promise form and one status list (PRO-01, STA-01) so reps are not given extra logging work (R1), and suppression rules in REM-01 (paid and closed cases) and RTE-02 (hand-offs) so reminders are not noisy (R2). Reporting (REP-01) is P2 but protected, because it is what stops team leaders falling back on the manual shift check (R3).
- **ROI model.** The Week 1 model ranks reminders (OPP-02) first, but its cash return is negative in Year 1. The order therefore favours control and measurement (audit, reminders, the weekly summary) over richer screens, and puts the time-saving extras (SUM-01) last.

This is not screen order: the audit trail, data store, access and routing rules come before the richer journey screens.

## Open items carried as assumptions

- Max-hold defaults (1 working day collections side, 2 compliance side) were confirmed by Gareth and Daniel as starting values. They remain assumptions to review, not policy. Daniel Okoye is the accountable owner; he names his delegate and the Finance person before go-live.
- Hand-back and close: after accepting, the receiving function can close a case or hand it back to the rep's queue (RTE-03, new status "handed back"). Gareth asked for this after the To-Be sign-off, so the map ends at hand-off. The map is not redrawn.
- Age of cases on the team-leader review list is a nice-to-have (noted on REP-01), not in the criteria.
- Finance reconciliation for payment claims: accountable owner Daniel, who names the person who runs it before go-live.
- Vulnerable-customer policy: name and location unconfirmed (dependency on RTE-02, owner Daniel).
- Whether payment status can be read from the legacy database (PRO-03 is rep entry, with the database as an optional pre-fill).
- External owners still TBC: legacy database, internal notification route, staff identity service, outbound channel.

## Story index

| Rank | ID | Title | Epic | Priority | Must/Should | Points | Scope ID |
|---|---|---|---|---|---|---|---|
| 1 | DAT-01 | Hold promises, statuses and audit data in one store | Non-functional and messaging | P1 | Must | 8 | C1, C2, C3a, C4a (enabler) |
| 2 | ACC-01 | Role-based access with every action tied to a named user | Staff access and case checks | P1 | Must | 3 | C4a (enabler) |
| 3 | STA-01 | Choose a case status from one agreed list | Account visibility | P1 | Must | 2 | C3a |
| 4 | AUD-01 | Record every change with who, what and when | Reporting and audit | P1 | Must | 3 | C4a |
| 5 | REM-01 | Remind the rep when a follow-up is due, with status and next step | Account visibility | P1 | Must | 5 | C1, C3a |
| 6 | PRO-01 | Record a promise to pay in a structured form | Promise-to-pay | P1 | Must | 5 | C2 |
| 7 | RTE-01 | Flag a case for hand-off with reason and context pack (includes plan-request exit) | Routing and exceptions | P1 | Must | 5 | C5 |
| 8 | RTE-02 | Pause contact until accepted, and escalate if not | Routing and exceptions | P1 | Must | 5 | C5, C1, C3a |
| 9 | REM-03 | Retry no-response cases, then team-leader review | Routing and exceptions | P2 | Must | 3 | C1, C4a |
| 10 | RTE-03 | Close an accepted hand-off, or hand it back to the rep's queue | Routing and exceptions | P2 | Must | 3 | C5 |
| 11 | PRO-02 | Move a promise date without losing the original | Promise-to-pay | P2 | Must | 2 | C2 |
| 12 | PRO-03 | Record the outcome when a promise falls due | Promise-to-pay | P2 | Must | 3 | C2, C4a |
| 13 | EXC-01 | Log a failed verification or wrong person | Staff access and case checks | P2 | Must | 2 | C4a |
| 14 | REP-01 | Weekly summary of exceptions and drops | Reporting and audit | P2 | Must | 3 | C4a |
| 15 | SUM-01 | One-screen account history summary | Account visibility | P3 | Should (first to drop) | 5 | C3b |
| 16 | MSG-01 | Customer confirmation of promise and due-date reminder | Non-functional and messaging | P3 | Should (first to drop) | 3 | C6 |
| 17 | REP-02 | Manager live view of the figures | Reporting and audit | P3 | Should (first to drop) | 5 | C4b |
