# To-Be Workflow (Smart-Recovery Phase 1): Outcomes and Exception Paths

Files: [smart-recovery-phase1-to-be-workflow.bpmn](./smart-recovery-phase1-to-be-workflow.bpmn) (diagram), [smart-recovery-phase1-to-be-workflow.svg](./smart-recovery-phase1-to-be-workflow.svg) (exported image). Capability IDs (C1 to C6) match [phase-1-scope.md](./phase-1-scope.md). C6 is a Should item, marked "first to drop" on the map.

**Colour key on the map:** red = Week 1 pain point, green = measurable outcome or resolved, purple = exception path (logged, retry or review), blue = hand-off to a human team, amber = Should item (first to drop), grey = assumption or rule to confirm, black/white = Must items.

## Measurable outcomes and Week 1 pain points

| ID | Where on the map | Outcome | Type | How measured (Week 1 baseline) | Week 1 pain point |
|---|---|---|---|---|---|
| O1 | Reminder and case surfaced (C1, C3a) | Next action is visible and prompted on the due date | Faster next action | Share of activities with a follow-up date (85.2%); share of follow-ups missed (14%) | Missed follow-ups (BP-6, FA-06 14%); blank follow-up date (BP-3, 14.8%) |
| O2 | Save promise (C2, C4a) | Promise saved once in structured form, no spreadsheet re-keying | Reduced admin effort | Spreadsheet-logged share (25.2%) | Spreadsheet logging (BP-1, 25.2%); manual promise tracking (BP-4) |
| O3 | Broken promise path | Next follow-up date set automatically; part-payments flagged to the rep | Improved follow-up consistency | Share of broken promises with a next follow-up date set (no baseline); missed follow-ups (14%) | Missed or delayed follow-up (BP-6, FA-06 14%) |
| O4 | Exception logging (C4a) | Every exception logged and counted in the weekly exception summary | Clearer reporting | Exceptions counted by reason code each week (no baseline today) | No manager visibility (BP-5); unmeasured drops (BP-1) |
| O5 | Hand-off with context pack (C5) | No re-asking or re-checking when a case moves to a human team | Faster next action | Duplicate-check share (20.4%) | Re-checking (BP-2, 20.4% duplicate checks) |

Targets are not set yet. They are to be agreed with Gareth and baselined in Phase 1.

## Lanes

| Lane | Job in the flow |
|---|---|
| Customer | Receives contact, responds (or not), receives the optional confirmation and due-date reminder |
| Representative | Opens the case, contacts the customer, verifies identity by the existing bank check, discusses options, captures the promise, decides routing |
| Smart-Recovery portal | Raises the reminder, surfaces status and next step, saves the structured promise, writes audit entries, creates hand-off flags, tracks the due date |

## Main path

1. Portal detects a follow-up due or a newly overdue case, surfaces it with status and next step and reminds the rep (C1, C3a).
2. Rep opens the case and contacts the customer.
3. Customer responds. Rep checks it is the right person and verifies identity (existing bank check).
4. Rep discusses balance and options. Customer agrees to pay on a date, or asks to move an existing promise date.
5. Rep captures or amends the promise: amount, date, channel (C2). Portal saves it, sets the follow-up and writes the audit entry (C2, C4a). An amendment is a new audit entry, so history is kept. Moving a promise date is therefore not an exception.
6. Optional confirmation and due-date reminder to the customer (C6, Should, first to drop).
7. Portal waits for the due date and checks payment:
   - Paid: log and close (Resolved).
   - Part-paid: rep agrees the next step for the balance and logs it (C4a). The balance returns to the follow-up queue.
   - Not paid: log the broken promise, set the next follow-up and return to the follow-up queue. Reminders keep firing.

## Exception paths (each ends at a labelled end event)

| Exception | What happens | End point |
|---|---|---|
| Failed verification, or wrong person answering | Rep cannot verify the customer or is not speaking to the account holder. Portal logs a reason code and sets a follow-up. No account details are shared. | Logged, nothing disclosed |
| Ineligible payment-plan case | Customer asks for a plan. Plans are outside Phase 1, so the portal logs the request and routes it with the context pack (C5). | Plan request handed off, owner Gareth |
| Customer abandonment | No response, or the customer ends contact without agreeing. Portal logs it and schedules a retry (C4a). | Logged, retry scheduled |
| Manager intervention (retry limit reached) | After the last retry (default 3 over 5 working days, configurable), the case goes to team leader review with the context pack (C4a, C5). | Team leader decides next step |
| Hardship, vulnerability or bereavement (collections side) | Portal creates a hand-off flag and pauses contact (C5). A rep can raise it at any step. | Handed off with context; owner Gareth |
| Dispute, legal, suspected fraud or payment claim (compliance side) | Same flag and context pack, pauses contact (C5). | Handed off with context; owner Daniel; payment claims: Finance, owner named by Daniel |

Context pack on every hand-off: reason, status, contact history, any promise on record, rep notes, and a vulnerability indicator where one applies. The customer is not asked to repeat anything.

**Hand-off reason codes** (counted separately in the weekly exception summary and O4):

| Group | Reason codes | Accountable owner |
|---|---|---|
| Collections side | Hardship, vulnerability, bereavement, plan request | Gareth |
| Compliance side | Dispute (including a disputed overpayment), legal, suspected fraud (customer-reported) | Daniel |
| Payment claim | "Already paid", duplicate or over-deduction where the ledger shows the payment. This is reconciliation, not a dispute | Finance: Daniel (interim) names the receiving-role holder before go-live |

**Suspected fraud is a scope addition** (not in the Week 1 hand-off list): flag it in the board pack. It is rep-selected and records a customer claim, not a system finding. The rep notes the condition: the customer does not recognise the account or debt, an identity detail did not match (say which), or the customer reports someone else used the account.

**Contact pause (principle level):** every C5 hand-off, including payment claims, moves the case to "handed off, awaiting acceptance" and suppresses reminders and retries until a receiving-role user accepts. Broken promises, part-payments and no-response cases keep their reminders. The pause is configurable (consistent with R2). A configurable maximum hold, set separately for each route, escalates a case nobody accepts: 1 working day to Gareth (collections side, confirmed by Gareth), 2 working days on the compliance side (confirmed by Daniel as the default, a flagged assumption) and 2 working days for Finance (a flagged assumption that may prove shorter). The escalation owner is a named fallback: Gareth for the collections side, Daniel for the compliance side and Finance, for now. Daniel is the setting owner for the compliance and Finance routes. The exact vulnerable and bereaved rule is "confirm against policy", logged as a C5 dependency (owner Daniel).

**Self-service is not in Phase 1.** Every journey is rep-initiated. The only customer touch is the optional outbound confirmation and due-date reminder (C6, Should, first to drop) with a callback route. Self-service is a later consideration, left out deliberately.

## Scope check

- **Verification:** no customer login or identity service. The map uses the rep's existing bank check only.
- **Payment plans:** excluded. The map shows only the exit: log the request and hand off (C5).
- **Specialist cases:** the portal routes them with context and does no handling. Owners are named people, so the board pack carries no bare "TBC".
- **Not on the map:** customer-led capture, plan selection, a dashboard (C4b) or the next-step summary (C3b).

## Sign-off status

Signed off by Gareth (collections-side owner, retry rule, new status), Daniel (compliance-side owner, contact-pause principle, record fields, payment-claim routing, fraud as a customer claim) and Priya (matches scope and the Must/Should split).

Open items, carried as flagged assumptions so the backlog is not held up:

- Max-hold defaults, set separately for each route: 1 working day on the collections side is confirmed by Gareth; 2 working days on the compliance side is confirmed by Daniel as the default, with Daniel as the setting owner; 2 working days for Finance is a flagged assumption that may prove shorter. None is a policy-derived figure. Escalation goes to a named fallback: Gareth (collections side), Daniel (compliance side and Finance, for now, as interim accountable owner).
- Receiving roles (ACC-01): who accepts, closes or hands back a case is a role defined by function, not an individual. Collections side: any team leader, with the size of the team-leader pool a flagged assumption for Gareth to confirm. Compliance side and Finance reconciliation: holders named by Daniel before go-live (flagged assumptions). The accepted-by user is recorded in the audit entry and shown in the exception log.
- Finance reconciliation for payment claims: accountable owner Daniel (interim), who names the holder of the Finance receiving role before go-live (flagged assumption).
- Vulnerable-customer policy: name and location unconfirmed (C5 dependency, owner Daniel).
- Collections max-hold (1 working day) and retry limits, confirmed by Gareth as starting defaults, reviewed against month-one data.
- Hand-back or close by the receiving function: added to the backlog (RTE-03) after Gareth's review. The map ends at hand-off and is not redrawn. RTE-03's To-Be step reads "Post-hand-off (not yet on the signed-off map, open item)", and the prototype annotation and the deck state the same gap.
- Payment check on the due date: the rep records paid, part-paid or not paid by hand (PRO-03), so Phase 1 does not check payment automatically. It pre-fills from the legacy database only if that exposes payment status (A1).
- Any further gap notes from Gareth become reason codes, not new branches.
