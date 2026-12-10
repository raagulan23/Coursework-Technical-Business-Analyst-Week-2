# Smart-Recovery Phase 1: Scope & Prioritisation

Legacy Trust Bank, Technical Business Analyst Week 2, Challenge 1. Evidence IDs (`OPP-`, `FA-`, `B-`, `SN-`, `BP-`) trace back to the Week 1 discovery (ROI model, JTBD, As-Is BPMN).

## 1. Phase 1 in one paragraph

Phase 1 is a **representative-led** tool, not a customer login portal. Representatives record promises to pay in a structured form, the system reminds them when follow-ups are due, statuses follow one agreed list, and every exception and drop is logged. Anything outside straightforward cases is handed off with a flag and a reason. Customer-led capture (self-service promises, identity verification, payment-plan selection) is deliberately held back.

## 2. ADKAR assessment

Ratings (High / Medium / Low) are my assessment from Week 1 evidence. They are not confirmed by the stakeholders.

| Group | Awareness | Desire | Knowledge | Ability | Reinforcement | Key risk |
|---|---|---|---|---|---|---|
| **Collections representatives** (Gareth's team) | Medium-High: they live the re-checking (20.4% duplicate checks) and spreadsheet reconciliation (25.2%), but haven't seen why structured fields are needed | Medium: they want fewer re-checks but fear a tool that adds logging effort and changes nothing | Low: no one has seen the canonical statuses or promise form; statuses currently have 18+ spellings | Medium: used to the 20-year-old database; average activity is 7 min; little time for training (30-min walkthrough limit) | Low: nothing today shows the tool saved them time, and spreadsheets stay available | Bypass the tool: keep using spreadsheets and free text |
| **Team leaders** (Gareth, shift leads) | High: follow-ups slip between shifts and they have no visibility | Medium-High: supportive, but only if complex cases have clear escalation paths | Low-Medium: the rules behind `next_action_unclear` (12.9%) are undocumented; they haven't seen the To-Be workflow | Medium: they must coach reps and review exceptions on top of their current day | Low: their shift-handoff check is the only control today (BP-5) and is inferred, not observed | Keep relying on the manual check and ignore the exception log |
| **Finance & Compliance** (Daniel) | High: accepts there is a problem | Medium: won't release funding without an actionable plan; sceptical of uplift claims | Medium: has seen the Week 1 value case, not the audit design | High: can approve, but only once scope, value logic and trade-offs are clear | Low: no pilot metrics yet to confirm value | Approval delayed or withheld, stalling Phase 1 |
| **Customers** (inferred, not interviewed) | Low: unaware of any change | Low-Medium: want to resolve the debt but may distrust automated messages | Low: don't know what a confirmation message means | Medium: can reply or call if the route is obvious | Low: nothing confirms their promise was recorded | Ignore or misread automated messages and phone reps instead |

## 3. Change risks and mitigations

| # | Risk | Group | Mitigation | Where it appears in scope |
|---|---|---|---|---|
| R1 | Reps bypass the tool or skip the structured fields, because it adds logging time and spreadsheets remain available | Reps | Keep the promise form to a few fields with a canonical-status picklist. Walk 2-3 reps through the prototype using synthetic data before the design is locked. Track the spreadsheet-logged share against its 25.2% baseline | C2, C3a, C4a |
| R2 | Reps ignore reminders if they are noisy or wrong (e.g. firing on paid/closed accounts where a blank follow-up date is legitimate) | Reps, team leaders | Reminders fire only for open accounts with a promise or follow-up date, are suppressed on paid/closed accounts, and are rule-configurable by Gareth's team | C1 |
| R3 | Team leaders keep using the manual shift check and never look at the exception log | Team leaders | The weekly exception summary (drops, unclear outcomes, overdue follow-ups) replaces the manual shift check as the control | C4a |
| R4 | Finance and compliance delay approval because value is unproven or the audit trail is missing | Finance & Compliance | The audit trail is built in from the start. No uplift is claimed. Pilot success measures are agreed with Daniel before build | C4a, plus scope exclusions |
| R5 | Customers ignore or misread automated messages and phone reps instead | Customers | The message uses plain wording, names a callback route, is sent only after a rep-agreed promise, and is a nice-to-have, so it can be dropped without affecting the core | C6 |

## 4. Phase 1 scope: included

Priority follows MoSCoW: **Must** means Phase 1 fails without it, **Should** means it can slip without breaking the core. Size is a relative effort guess, to be checked in the backlog. The backlog sizes the Must work at 52 points against about 17 here, because the first guess left out the data and access foundation, the full promise record and the hand-off flow (contact pause, max-hold, reason codes, fraud, close and hand-back).

| ID | Capability | Priority | Size | Week 1 link | Justification | Depends on |
|---|---|---|---|---|---|---|
| C1 | **Follow-up reminders to reps** (due-date and shift hand-off) | Must | S-M | OPP-02 (ranked #1) | Cheapest build and the most direct fix for missed follow-ups (FA-06, 14%) and missing dates (14.8%). Also the first step in the Week 1 recommendation. Part of the mitigation for R2 | **Legacy DB:** read access to follow-up date, status and shift data. **External:** the internal notification route (owner TBC). **Business:** Gareth confirms reminder rules |
| C2 | **Rep-captured promise-to-pay** (structured form, straightforward cases only) | Must | M | OPP-04, narrowed to rep capture | Gareth's priority. It gives reminders a date to act on and ends promises living in reps' heads or spreadsheets (BP-4). Keeping capture rep-led avoids identity verification and hardship routing. The short structured form is part of the mitigation for R1 | **Legacy DB:** write-back of promises (or a side store synced to it). **Business:** compliance agrees the record fields and retention. Each promise is tied to the verified customer reference and the contact or transaction ID of the channel event that created it (Daniel); if a channel gives no ID, the rep enters a call reference. Retention and consent wording: "confirm against policy / later consideration" |
| C3a | **Canonical status picklist** for new and updated records | Must | S | OPP-03, light version | Reminders and promises can't work on 18+ status spellings (about 12 real statuses). A picklist stops the drift without rebuilding history. Part of the mitigation for R1 | **Business:** sign-off of the status list by Gareth and the operations lead. **Legacy DB:** ability to enforce or map values |
| C3b | **Consolidated next-step summary** on opening an account | Should | M | OPP-01 | Reduces re-checking (20.4%). Its benefit is time freed, not cash, so it ranks below the core | **Legacy DB:** reading history across sources. Spreadsheet data stays out |
| C4a | **Audit trail, exception and drop log, weekly exception summary** | Must | S-M | OPP-05 (light version) | Daniel wants data capture and audit from the start. Gareth wants observability. It also serves as the mitigation for R3 and R4 | **Legacy DB:** a place to store events. **Business:** compliance agrees what is logged |
| C4b | **Manager dashboard** over the log | Should | M | OPP-05 | Nicer than the weekly summary, but not needed to prove value | Depends on C4a |
| C5 | **Hand-off flag for out-of-scope cases** (hardship, vulnerability, bereavement, plan request, dispute, legal, fraud suspicion, payment claim): flag, reason, owner | Must | L (about 13 pts in the backlog; grew from S after To-Be sign-off: contact pause, max-hold, reason codes, fraud, close and hand-back) | OPP-05 (ranked #4), which records hand-off exceptions; BP-4 | Makes sure complex cases never get stuck or land back on agents as clean-up. This is Gareth's escalation-path requirement. Reason codes let the weekly summary count hand-offs by group. Suspected fraud is a scope addition, rep-selected and customer-reported only. A configurable maximum hold escalates a case the receiving function never accepts. Reason codes, owners and hold defaults are in the To-Be outcomes document | **Business:** accountable owners (A9). **Compliance:** contact-pause policy, owner Daniel, name and location unconfirmed (acceptance criteria on C1, C3a and C5) |
| C6 | **Customer confirmation and due-date reminder message** (outbound only, no login, with callback route) | Should | S | OPP-02 (due-date follow-up) | Gives customers a visible touchpoint and cuts missed promises, with no identity verification needed. It is the mitigation for R5 | **External:** outbound email/SMS channel (owner TBC). **Business:** compliance approves the wording and contact frequency. **Legacy DB:** customer contact details |

**Must-haves:** C1, C2, C3a, C4a, C5. **Nice-to-haves:** C3b, C4b, C6.

## 5. Phase 1 scope: excluded

| Excluded | Reason |
|---|---|
| Customer-led promise-to-pay and a customer login or account summary | Needs identity verification and hardship routing, both of which are out of scope. Recorded as a later consideration |
| Identity verification | Needs an external identity service and compliance approval. Not needed while capture is rep-led |
| Full payment-plan selection (FA-07) | Needs affordability and fair-treatment rules. It is the highest-complexity item (FA-11 £85k+), its uplift is unvalidated and Week 1 ranked it 5th for immediate build |
| Hardship, vulnerability, dispute, legal, fraud, payment reconciliation and other specialist handling | Needs human judgement and safe escalation. Phase 1 flags and hands off with context (C5), it does not decide or handle |
| Final case resolution sign-off and ambiguous or disputed outcomes | Needs accountable human review |
| Uplift and revenue forecasts | FA-07, FA-08 and FA-09 are unvalidated, and the 15% revenue-loss figure is unsourced. Telemetry collects a real baseline instead |
| Replacing the legacy database or migrating all spreadsheets | Too costly and risky for Phase 1. Phase 1 works through a minimal read/write interface |
| Self-service eligibility rules based on `self_service_candidate` | Its owner and criteria are unknown, and the 77.5% vs 38% gap is unreconciled. Rep-led capture means Phase 1 does not depend on it |

## 6. Assumptions

Each assumption has a check and an owner. Owners marked TBC are external, and they are flagged as dependencies in the backlog.

| # | Assumption | How to check | Owner |
|---|---|---|---|
| A1 | The legacy database can expose follow-up date, status and outcome for reading, and accept promise writes, directly or through a synced side store. **Fallback if it can't:** Phase 1 runs on a side store (a standalone table or file) holding promises, the status picklist and the audit log, drives reminders from it, and exports or syncs to the legacy database periodically. The acceptance criteria for C1, C2, C3a and C4a include this fallback, so none of them stalls on A1 | Ask the legacy database owner for read/write options | IT / database owner (TBC, external) |
| A2 | The roughly 12 canonical statuses, plus the new hand-off statuses "handed off, awaiting acceptance" and "handed back", can be signed off before the build starts | Ask Gareth and the operations lead to approve the list | Gareth Evans |
| A3 | A structured promise takes no longer to log than today's free-text entry (7-minute average activity) | Time it in the rep walkthrough with 2-3 reps using synthetic data | Raul with Gareth's reps |
| A4 | For planning, straightforward cases are about 38% of volume (FA-03) until the 77.5% flag gap is reconciled | Confirm FA-03 with Daniel | Daniel Okoye |
| A5 | Reminders reach reps through an existing internal channel, so no new customer channel is needed for the Must items | Confirm which channel exists | TBC (external dependency, flagged in the backlog) |
| A6 | Compliance accepts the promise record fields, audit log content and retention | Share draft fields for review | Daniel Okoye |
| A7 | Build effort uses Week 1 estimates (about £45k per low-complexity component, FA-10) and has not been re-estimated | Estimate each story in the backlog | Raul estimates. Priya reviews |
| A8 | No-response retries are a configurable rule: 3 attempts over 5 working days, channel varied, then team leader review. Reminders and retries pause while a handed-off case awaits acceptance, up to a configurable maximum hold (1 working day collections side; 2 working days compliance side, Daniel's setting) | Gareth agreed the collections defaults. Daniel confirmed the compliance default (10 Dec) as a flagged assumption, not a policy-derived figure. Review the limits against month-one attempt data | Gareth Evans (collections side), Daniel Okoye (compliance side) |
| A9 | Every hand-off reason has a named accountable person, not a team: Gareth for collections-side (hardship, vulnerability, bereavement, plan requests), Daniel for compliance-side (dispute, legal, suspected fraud) and for naming the Finance owner of payment claims | Accepted by Gareth and Daniel. Still to name before go-live, by Daniel as interim accountable owner: the compliance-side and Finance receiving-role holders. Gareth's collections-side role is held by any team leader, and the pool is a flagged assumption for him to confirm | Gareth Evans, Daniel Okoye |

## 7. Dependencies and constraints

| Item | Type | Affects | Check |
|---|---|---|---|
| Legacy database read/write access | Dependency (legacy) | C1, C2, C3a, C3b, C4a | See A1. The side-store fallback is written into the acceptance criteria |
| Canonical status sign-off | Dependency (business) | C1, C2, C3a | See A2 |
| Compliance approval of record fields, log content and message wording | Dependency (external) | C2, C4a, C6 | See A6 |
| Policy check on the contact pause for vulnerable and bereaved customers: the hand-off flag captures indicator, reason and contact history and pauses contact until the receiving function accepts. Exact rule is "confirm against policy" | Dependency (compliance) | C1, C3a, C5 | Owner: Daniel. Policy name and location unconfirmed, so carried as a flagged assumption. Acceptance criteria stay at principle level until then |
| Internal notification route and outbound channel owners | Dependency (external) | C1, C6 | Owners unknown. Flag as external dependencies in the backlog |
| Delivery capacity of about two weeks for a junior team | Constraint | Whole scope. This is why 3 of 8 items are Should | Priya has no confirmed velocity. The backlog states this assumption and sizes against it, and she reviews the estimates |
| No new queue or backlog for agents | Constraint (Week 1 design rule) | C5, C1 | Review in the To-Be workflow |
| Rep time is limited (30-minute walkthrough) | Constraint | R1 mitigation | Plan the walkthrough in the schedule |
| Prototype and walkthrough use only synthetic or anonymised data | Constraint | Prototype | Agreed with Daniel in Week 1 |

## 8. Why this scope is credible

Phase 1 follows the Week 1 ranking. Reminders (OPP-02) are first because they are the cheapest build and hit the leak the evidence points to most directly: 14% of follow-ups missed and 14.8% of activities with no follow-up date. Rep-captured promise-to-pay gives Gareth what he asked for and gives those reminders something to act on. The status picklist and audit log are small, and they address the two things Daniel and Gareth worry about most, which are auditability and observability. They also provide the mitigations for the main adoption risks (R1, R3 and R4).

I have kept the value claims modest on purpose. Phase 1 alone does not repay its cost in Year 1 on cash (OPP-02 is about -77% ROI), and most of the benefit is time freed, which is non-cash. The case rests on controlling the leak and being able to measure it. Success is judged on measures with Week 1 baselines: follow-up date present (85.2%), duplicate checks (20.4%) and spreadsheet logging (25.2%), plus promises made vs kept, which has no baseline yet. The self-service uplift, the only opportunity with positive modelled ROI, rests on unvalidated assumptions, so it waits for pilot data. The build stays buildable: the Must items are small to medium, each dependency is named, the legacy database risk has a fallback, and the Should items can slip without breaking the core.

## 9. Deliverables schedule

Deadline: **Friday 11 December, 12:00**. Working hours are 09:00-19:00 with a 09:00-09:10 kick-off and a 13:45-15:30 workshop. Assuming lunch is 12:00-13:00, that leaves about 14 working hours: roughly 4 on Wednesday (from midday), 7 on Thursday and under 3 on Friday morning.

### Deliverables

| Deliverable | Target completion | Estimate | Likely blocker | Justification |
|---|---|---|---|---|
| This scope document, plus the message to Priya | Wed 9 Dec, 12:30 | Done. Priya reviewed and approved | Priya's feedback may require changes | Everything else builds on the scope, so it is settled first |
| To-Be workflow (journey plus exception paths) | Wed 9 Dec, 17:15 | 2.5 h (13:00-13:45, then 15:30-17:15) | Covering every exception without overloading the diagram. Gareth will check escalation paths | Done before the backlog, because stories are written from workflow steps. It must show hand-off (C5), promise capture (C2), reminders (C1) and the log (C4a) |
| Prioritised Jira backlog (epics, stories, acceptance criteria) | Thu 10 Dec, 11:30 | 3.5 h (Wed 17:15-18:30, Thu 09:10-11:30) | Making acceptance criteria testable. Unknown Jira format and ticket-writing conventions. Estimating every story | Done after the workflow and before the prototype, so the prototype matches the backlog (Priya's main test). Must items first; Should items tagged "first to drop". C1, C2, C3a and C4a include the A1 side-store fallback. External dependencies are flagged and every story is estimated for Priya to review |
| Annotated prototype (about 7 screens) | Thu 10 Dec, 17:15 | 3.0 h (Thu 11:30-12:00, 13:00-13:45, 15:30-17:15) | The AI builder produces output that drifts from the backlog and needs repeated fixes. Annotations take longer than expected | Shows the Must items only (C1, C2, C3a, C4a, C5). One annotation note lists the Should items as not shown and first to drop. Screens are annotated with backlog story IDs |
| Deck skeleton (Pyramid Principle storyline and slide titles) | Wed 9 Dec, 19:00 | 0.5 h (18:30-19:00) | Choosing the cost and ROI figures to quote. Week 1 numbers are mostly unvalidated | Priya asked for an earlier start so Thursday isn't squeezed. Fixing the main message early keeps the backlog and prototype pointing at what the deck must prove |
| Executive deck and speaker notes: full draft | Thu 10 Dec, 19:00 | 1.75 h (17:15-19:00), starting from the Wednesday skeleton | Fitting the prototype screens and final numbers into the slides | Priya asked for a full draft on Thursday evening, so Friday is only recording and fixes. It uses the same Must/Should split as the backlog and prototype |
| Recording and final fixes | Fri 11 Dec, 11:00 | 1.75 h (09:10-11:00) | Retakes of the recording. Any rework from earlier deliverables landing on Friday | Last, because it needs the finished deck. The hour before 12:00 is a deliberate buffer for submission |

### Day by day

| When | Plan |
|---|---|
| Wed 9 Dec, 13:00-13:45 | To-Be workflow: start |
| Wed 9 Dec, 15:30-17:15 | To-Be workflow: finish |
| Wed 9 Dec, 17:15-18:30 | Jira backlog: epics and Must stories |
| Wed 9 Dec, 18:30-19:00 | Deck skeleton |
| Thu 10 Dec, 09:10-11:30 | Jira backlog: remaining stories, acceptance criteria, estimates, prioritisation |
| Thu 10 Dec, 11:30-12:00 and 13:00-13:45 | Prototype: build |
| Thu 10 Dec, 15:30-17:15 | Prototype: annotations and consistency check against the backlog |
| Thu 10 Dec, 17:15-19:00 | Full deck draft and speaker notes |
| Fri 11 Dec, 09:10-11:00 | Fixes and the recording |
| Fri 11 Dec, 11:00-12:00 | Buffer, final check and submission |

### Consistency rule

The Must/Should split must be identical in the backlog, prototype and deck. The Must items are C1, C2, C3a, C4a and C5. The Should items are C3b, C4b and C6. The backlog and deck label each Should item "first to drop". The prototype shows the Must items only, with one annotation note listing the Should items as not shown and first to drop.

### Contingency

The schedule is tight. If time runs short, cut the **Should** items first (C3b, C4b, C6) and keep the Must items. If a deliverable overruns, the full deck draft on Thursday evening is the item to protect, because the recording on Friday cannot start without it.
