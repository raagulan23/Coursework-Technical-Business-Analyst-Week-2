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

- Max-hold defaults, set separately for each route: 1 working day on the collections side is confirmed by Gareth; 2 working days on the compliance side is confirmed by Daniel as the default, with Daniel as the setting owner; 2 working days for Finance is a flagged assumption that may prove shorter. None is a policy-derived figure. Escalation goes to a named fallback: Gareth (collections side), Daniel (compliance side and Finance, for now, as interim accountable owner).
- Receiving roles (ACC-01): who accepts, closes or hands back a case is a role defined by function, not an individual. Collections side: any team leader, with the size of the team-leader pool a flagged assumption for Gareth to confirm. Compliance side and Finance reconciliation: holders named by Daniel before go-live (flagged assumptions). The accepted-by user is recorded in the audit entry and shown in the exception log.
- Hand-back and close: after accepting, the receiving function can close a case or hand it back to the rep's queue (RTE-03, new status "handed back"). Gareth asked for this after the To-Be sign-off, so the map ends at hand-off. The map is not redrawn. A second hand-back goes to the team-leader review list, so a case cannot bounce between teams (Priya, an RTE-03 criterion).
- Age of cases on the team-leader review list (Gareth, Task 5 review) is now an acceptance criterion on REP-01. It is derived from the date a case entered the list, so there is no new data and no re-estimate.
- Identity check: the name and location of the bank's documented check are unconfirmed, so the item list is a flagged assumption. Daniel accepts recording the items ticked (never the answers) with the user ID, time and check version.
- Vulnerability flag: where it lives today and the policy for treating flagged customers are not known (Daniel). A queue indicator is a later consideration. In Phase 1 the rep enters the indicator in the hand-off context pack (RTE-01).
- Finance reconciliation for payment claims: accountable owner Daniel (interim), who names the holder of the Finance receiving role before go-live (flagged assumption).
- Vulnerable-customer policy: name and location unconfirmed (dependency on RTE-02, owner Daniel).
- Whether payment status can be read from the legacy database (PRO-03 is rep entry, with the database as an optional pre-fill).
- External owners still TBC: legacy database, internal notification route, staff identity service, outbound channel.

## Changes after the Task 5 review

Raised in the prototype walkthrough with Gareth, Priya and Daniel. None changes the story points (total 65, Must 52, Should 13).

| Story | Change | Raised by |
|---|---|---|
| REP-01 | New criterion: the team-leader review list shows how long each case has been on it | Gareth |
| REP-01 | New criterion: the summary shows promises past due with no outcome recorded, because PRO-03 outcome entry is manual | Gareth |
| REM-01 | New criterion: the case queue shows only name, status and follow-up date, with no balance or account details | Priya |
| EXC-01 | Criterion made testable: opening a case before the check is recorded shows no balance or account details | Priya |
| PRO-01 | The verification record holds the items ticked (never the answers), user ID, time and check version | Daniel |
| RTE-01 | The vulnerability indicator in the context pack is entered by the rep | Priya |
| RTE-02 | Max-hold wording corrected: 1 working day confirmed by Gareth; 2 working days confirmed by Daniel as the default. Both are flagged assumptions | Gareth, Daniel |
| ACC-01 | Three receiving roles defined by function (collections side held by any team leader; compliance side and Finance holders named by Daniel before go-live), each seeing only the cases routed to its function. Same points | Priya, Gareth, Daniel |
| RTE-02 | Acceptance is by a receiving-role user, with the accepted-by user ID in the audit entry. Max-hold, pause and escalation owner are separate settings per route. Finance default 2 working days (flagged assumption). Escalation goes to a named fallback (Gareth for the collections side, Daniel for the compliance side and Finance, for now) | Gareth, Daniel |
| RTE-03 | Hand-back reason is mandatory, and close and hand-back are done by the receiving role | Daniel |
| REP-01 | New criterion: the exception log shows who accepted each handed-off case. Third small criterion derived from existing audit and date data, so no re-estimate | Gareth |
| RTE-03 | New criterion: a case handed back a second time goes to the team-leader review list, not the rep's queue, so it cannot bounce between teams. It reuses the existing review list and audit entries (no new data, queue or screen). Stays 3 points: relative sizing, no confirmed velocity | Priya |
| RTE-02, REP-01, ACC-01 | Tidy-up, no scope or points change: assumptions and defaults moved from the acceptance criteria into Notes (RTE-02 now has 5 criteria), and change history removed from the Jira notes because it is recorded here | Raul |

Not added to the backlog:

- A vulnerability indicator in the case queue (a later consideration; no known legacy flag or policy).
- A read-only case-history view for team leaders and reviewers (a later consideration). It would need a new screen, a read-only reviewer role in ACC-01 and a re-check of the AUD-01 points, and it overlaps with SUM-01. Priya advised leaving it out unless Gareth or Daniel needs it for approval.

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
