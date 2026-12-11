# Smart-Recovery Phase 1 prototype

## Purpose

Clickable HTML/CSS prototype of the rep-led Phase 1 journey, with a small script that enforces three backlog rules (see How to open). The screens follow the Phase 1 scope (rep-led, Must stories only), see [phase-1-scope.md](../phase-1-scope.md). Story IDs refer to the backlog in [smart-recovery-phase1-backlog-notes.md](../smart-recovery-phase1-backlog-notes.md) and [Jira_SR1.csv](../Jira_SR1.csv). Fake data only, no backend.

## How to open

Open `signin.html` in a browser and click through. Saving or handing off a case does not change the queue, and nothing is stored. A small script (`prototype.js`) enforces three rules that are already in the backlog; everything else is static:

- Identity verification (PRO-01): "Verified, open account" works only when every item of the check is ticked, and the "Will record" line counts the items ticked. Otherwise the rep uses "Could not verify, or wrong person".
- Promise to pay (PRO-01): "Save promise" is blocked for an amount of £0 or less, or a date before the prototype's fixed date of 10 Dec 2026, and the hint turns red.
- Hand-off (RTE-01): "Raise hand-off" is blocked until a reason code is chosen.

Demo credentials are listed in the sign-in annotation below (fake, prototype only).

## Fake data

Every page reuses this data.

| Case | Customer | Account | Amount overdue | Status | Last outcome | Follow-up |
|---|---|---|---|---|---|---|
| 1 | Ms J. Carter | ending 4821 | £312.40 | Promise broken | Promised £100 on 1 Dec, not received | Overdue since 8 Dec |
| 2 | Mr D. Mensah | ending 7730 | £1,140.00 | No response, retry 2 of 3 | SMS sent 8 Dec, no reply | Due today, 10 Dec |
| 3 | Mrs L. Okafor | ending 2095 | £86.50 | Promise made | Promised £86.50 by 10 Dec | Due today, 10 Dec |
| 4 | Mr T. Wilson | ending 5518 | £2,450.00 | Handed off, awaiting acceptance | Hardship raised 9 Dec | Contact paused |

Display rule: the case queue and the verification screen show only the customer name, status and follow-up. The account ending and the amount overdue appear only from the account screen onward, after verification. The main journey and the hand-off example use Case 1 (hand-off reason Hardship, collections side, owner Gareth Evans). The no-response example uses Case 2. The promise-due and move-date example uses Case 3, whose promise was recorded against a verified identity check.

## Click paths

- **Main path:** `signin.html` (sign in as rep) > `index.html` > `verify.html` > `account.html` > `next-action.html` > `promise.html` > `confirmation.html`
- **Exception, failed verification:** `verify.html` > `verify-failed.html` > `index.html` (logged, nothing disclosed)
- **Exception, hand-off (includes a plan request):** `next-action.html` (or `promise.html`) > `handoff.html` > `index.html`
- **Exception, no response (customer abandonment):** `index.html` or `next-action.html` > `no-response.html` > `index.html`
- **Promise due date:** `index.html` > `promise-due.html` > `index.html`
- **Team leader view:** `signin.html` (sign in as team leader) > `weekly-summary.html` > `review-list.html`
- **Exception, no role:** `signin.html` (sign in with no role) > `signin-no-role.html` > `signin.html`

## Screens needed

Planned before building. The portal is rep-led, so the landing page is the staff sign-in followed by the case queue.

| Required screen | Prototype screen | Connects to |
|---|---|---|
| Landing page | `signin.html`, then `index.html` (case queue) | `verify.html`, `weekly-summary.html` (team leader), `signin-no-role.html` |
| Identity verification | `verify.html` | `account.html`, or `verify-failed.html` |
| Account summary | `account.html` | `next-action.html` |
| Choose next action | `next-action.html` | `promise.html`, `handoff.html`, `no-response.html` |
| Promise-to-pay and/or payment-plan flow | `promise.html` (a plan request goes to `handoff.html`) | `confirmation.html` |
| Confirmation or next steps | `confirmation.html` | `index.html` |
| Routed-to-representative or unsupported case | `handoff.html` | `index.html` |

Added to cover the exception paths and the monitoring needs:

| Screen | Why it is needed | Connects to |
|---|---|---|
| `verify-failed.html` | Failed verification or wrong person: log a reason and a follow-up, disclose nothing | `index.html` |
| `no-response.html` | No response or abandoned contact: log the attempt and the next retry | `index.html` |
| `promise-due.html` | Promise due: record paid, part-paid or not paid, or move the date | `index.html` |
| `signin-no-role.html` | Signed in with no role: no access | `signin.html` |
| `weekly-summary.html` | Team leader view of exception counts | `review-list.html` |
| `review-list.html` | Cases behind each count, with age | `weekly-summary.html` |

## Screens and annotations

Each screen's annotation is repeated here and shown at the bottom of the page.

### Staff sign-in (`signin.html`)

- **Screen:** Staff sign-in (landing page)
- **Stories:** ACC-01
- **Key data shown:** Username and password fields; demo credentials (fake, prototype only): rep sam.ahmed / demo-rep-1, team leader gareth.evans / demo-lead-1, user with no role alex.temp / demo-none-1
- **Rule:** Each user signs in as an individual with no shared logins; this screen stands in for the bank's existing staff sign-in, which is reused, so it is not a new login build and sits before the mapped journey; reps open and update cases, team leaders also see the exception log and the review list, managers read the summary reports; receiving roles for each hand-off route (any team leader on the collections side; compliance side and Finance holders named by Daniel before go-live, flagged assumptions) see only the cases routed to their function and accept or hand back those cases (RTE-02, RTE-03); every change records the user who made it; a user with no role sees no case data; there is no customer login in Phase 1
- **Next step:** The user signs in and lands on the view for their role
- **Branch outcome:** Rep goes to the case queue (main path); team leader goes to the weekly exception summary; a user with no role goes to the no-role screen (exception path)

### Signed in with no role (`signin-no-role.html`)

- **Screen:** Signed in with no role (exception path)
- **Stories:** ACC-01
- **Key data shown:** The username, the role (none) and a message; no case, account or summary data
- **Rule:** A user with no role sees no case data
- **Next step:** Back to sign-in
- **Branch outcome:** End of path "No case data shown"

### 1. Case queue (`index.html`)

- **Screen:** Case queue (rep home)
- **Stories:** REM-01, ACC-01
- **Key data shown:** Customer name, status, follow-up date; counts of due today, overdue and paused cases; the rep's role label; the case queue shows no balance or account details
- **Rule:** A reminder shows on the follow-up due date or when overdue, and carries across shifts; none for paid or closed cases or cases with no follow-up; handed-off cases are paused; no balance or account details are shown before identity is verified
- **Next step:** The rep opens a case
- **Branch outcome:** Case 1 goes to Verify identity (main path); Case 2 goes to Log contact result (REM-03); Case 3 goes to Record promise outcome (PRO-03); Case 4 is paused and not clickable

### 2. Identity verification (`verify.html`)

- **Screen:** Identity verification
- **Stories:** PRO-01, EXC-01
- **Key data shown:** Customer name and case status only; the checklist of the bank's existing check items (examples, to be replaced by the bank's documented check); the items ticked, the check version, rep user ID and time that will be recorded
- **Rule:** The rep completes the bank's existing identity check by phone and ticks each item done; the portal records which items were ticked with the user ID, time and check version, never the customer's answers, and does not verify the customer itself; no account details are shown until the check is recorded; no customer login is involved
- **Next step:** Verified goes to the account summary
- **Branch outcome:** Could not verify, or wrong person, goes to the failed-verification screen (exception path)

### 3. Failed verification or wrong person (`verify-failed.html`)

- **Screen:** Failed verification or wrong person (exception path)
- **Stories:** EXC-01, AUD-01
- **Key data shown:** Reason code, notes, next follow-up date, audit entry preview; no account details
- **Rule:** A reason code is required; recording it sets a follow-up date so the case is not dropped; the outcome is counted in the weekly exception summary and written to the audit log with the user ID and time
- **Next step:** Back to the case queue
- **Branch outcome:** End of path "Logged, nothing disclosed"

### 4. Account summary (`account.html`)

- **Screen:** Account summary
- **Stories:** STA-01, REM-01
- **Key data shown:** Customer name, account ending, amount overdue, current status, last outcome, next step (follow-up date and what is due), the verification record
- **Rule:** Shown only after verification is recorded; the status is chosen from one agreed list; the hand-off statuses can only be set by hand-off actions; works without the history summary (SUM-01 is not in this prototype)
- **Next step:** The rep chooses the next action
- **Branch outcome:** None on this screen; without a recorded verification the case cannot be opened

### 5. Choose next action (`next-action.html`)

- **Screen:** Choose next action
- **Stories:** PRO-01, RTE-01, REM-03
- **Key data shown:** Customer name and current status; the four outcomes of the conversation
- **Rule:** A hand-off can be raised from any open case at any step; payment plans are not offered or calculated, a plan request is only logged and routed; if the rep chooses a hand-off reason, no promise is saved
- **Next step:** The rep picks the outcome: promise, no response, or hand-off
- **Branch outcome:** Agrees to pay goes to the promise form (main path); no response goes to Log no response; plan request or any hand-off reason goes to the hand-off screen

### 6. Promise to pay (`promise.html`)

- **Screen:** Promise to pay (short structured form)
- **Stories:** PRO-01
- **Key data shown:** Amount, promise date, channel, call reference, the verification record the promise is tied to
- **Rule:** Amount, date and channel are required; a zero amount or a past date is rejected with a clear message; a promise can only be saved once identity verification is recorded; saving sets the follow-up date and writes an audit entry; if the audit entry cannot be written the promise is not saved and what the rep entered stays on screen
- **Next step:** Save the promise
- **Branch outcome:** Save goes to the confirmation; Hand off instead goes to the hand-off screen and no promise is saved

### 7. Confirmation (`confirmation.html`)

- **Screen:** Confirmation (promise saved)
- **Stories:** PRO-01, AUD-01
- **Key data shown:** Saved promise (amount, date, channel, reference), status, follow-up date, the audit entry with user and time
- **Rule:** The saved promise shows on the case straight away with no re-keying; the follow-up date is set; every change is recorded with who, what and when, including old and new values, and cannot be edited or deleted
- **Next step:** The rep returns to the case queue; the reminder fires on the follow-up date
- **Branch outcome:** End of the main path: promise made

### 8. Routed to a team, hand-off (`handoff.html`)

- **Screen:** Routed to a team (hand-off)
- **Stories:** RTE-01, RTE-02, ACC-01
- **Key data shown:** Reason code; the context pack (reason, status, contact history, promise on record, rep notes, whether identity was verified, what the customer has been told, vulnerability indicator entered by the rep); receiving role and escalation owner; pause and maximum hold; audit entry
- **Rule:** A reason code is required; raising the flag sets the status "handed off, awaiting acceptance" and writes an audit entry; reminders and retries are paused until a receiving-role user accepts (RTE-02); the receiving role is defined by function (any team leader on the collections side; compliance side and Finance holders are named by Daniel before go-live, flagged assumptions) and sees only the cases routed to its function (ACC-01); if not accepted within the maximum hold, set separately for each route (1 working day collections side, confirmed by Gareth; 2 working days compliance side, confirmed by Daniel as the default; 2 working days Finance, a flagged assumption) it escalates to the named fallback (Gareth for the collections side, Daniel for the compliance side and Finance, for now); a plan request is only logged and routed
- **Next step:** Raise the hand-off. A receiving-role user accepts it and the acceptance is recorded with the accepted-by user (RTE-02), but the receiving role's screen is not part of this prototype; after acceptance the case leaves the rep's reminders
- **Branch outcome:** End of path "Handed off with context", received by a team leader (collections side), the compliance-side receiving role or the Finance receiving role (holders named by Daniel Okoye); the later close or hand-back (RTE-03) is an open item, not yet on the signed-off map

### 9. Log contact result: no response (`no-response.html`)

- **Screen:** Log contact result: no response (exception path, customer abandonment)
- **Stories:** REM-03
- **Key data shown:** Attempts so far with channel, the retry rule, the result and channel for this attempt, what happens next
- **Rule:** The reason is recorded and the next retry date is set; the default is 3 attempts over 5 working days with the channel varied, each attempt logged; after the last attempt with no response the case goes to the team-leader review list with its contact history; the numbers can be changed without a rebuild; no retry is raised while a case is handed off
- **Next step:** Log the attempt
- **Branch outcome:** Attempts 1 or 2: next retry set. Attempt 3: end of path "Team leader decides next step"

### 10. Promise due: record the outcome, or move the date (`promise-due.html`)

- **Screen:** Promise due: record the outcome, or move the date
- **Stories:** PRO-03, PRO-02
- **Key data shown:** The promise on record, the three outcomes, amount received and next step for a part-payment, the new promise date, audit entries
- **Rule:** On the due date the rep records paid in full, part-paid or not paid by hand (the portal does not check payment itself; a pre-fill from the legacy database is optional and depends on it exposing payment status); paid in full closes the case as resolved and stops reminders; part-paid records the amount and returns the balance to the queue with a new date; not paid logs the broken promise, sets the next follow-up and keeps reminders going; moving a date keeps the original and every earlier date; each change writes an audit entry
- **Next step:** Save the outcome, or save the new date
- **Branch outcome:** Paid: resolved. Part-paid or not paid: back to the follow-up queue. Moved date: reminder moves to the new date

### 11. Weekly exception summary (`weekly-summary.html`)

- **Screen:** Weekly exception summary (team leader view)
- **Stories:** REP-01, ACC-01
- **Key data shown:** Exceptions by reason code with collections side, compliance side and payment claims separate; promises made and kept; share of open cases with a follow-up date; failed verification; no-response and retry-limit reviews; broken promises; overdue follow-ups; promises past due with no outcome recorded; hand-offs not accepted within the maximum hold; closed and handed-back cases by reason
- **Rule:** The summary is produced each week without anyone compiling it by hand; every count can be traced to the cases behind it; the figures match the audit log; team leaders and managers can read it
- **Next step:** The team leader follows a count to its cases and acts on overdue or unaccepted hand-offs
- **Branch outcome:** None; this is a report. Each count links to the cases behind it (the prototype links to the review list and exception log)

### 12. Review list and exception log (`review-list.html`)

- **Screen:** Review list and exception log (team leader view)
- **Stories:** REM-03, RTE-02, REP-01, ACC-01
- **Key data shown:** Cases that reached the retry limit with their contact history; hand-offs not accepted within the maximum hold with owner and deadline; how long each case has been on the review list; the exception log by reason code with rep, date, status and who accepted each hand-off; sample rows only
- **Rule:** After the last attempt with no response the case goes to the team-leader review list with its contact history; a hand-off not accepted within the maximum hold escalates to the named fallback for its route and shows in the weekly exception summary; every count in the weekly summary can be traced to the cases behind it; team leaders also see the exception log, which shows who accepted each handed-off case so acceptance by whoever is free is visible, and the review list, which shows how long each case has been on it so a case sitting for days is visible
- **Next step:** The team leader reviews the cases and chases the owner of any hand-off past its maximum hold
- **Branch outcome:** None; this is a list. The decision a team leader takes on a case is outside this prototype

## Not shown in this prototype

- Vulnerability indicator in the case queue (visible before the rep dials, with no balance): a later consideration, not a Phase 1 story and not shown on any queue row. It depends on a vulnerability flag existing in the legacy database and on Daniel Okoye's vulnerable-customer policy. In Phase 1 the rep enters the indicator in the hand-off context pack (RTE-01), and the hand-off pause is the only control.
- Receiving-role screen (RTE-02, RTE-03): receiving-role users (any team leader on the collections side; compliance side and Finance holders named by Daniel) accept, close or hand back in the portal under ACC-01, but their screen is not part of this prototype. The hand-off screen and the exception log show the result.
- Customer-facing access (login, self-service link): a later consideration. It depends on an identity service, compliance approval and hardship routing, and is not needed to approve Phase 1.
- Payment-plan selection: out of Phase 1. A plan request is logged and handed off (RTE-01).
- Second hand-back (RTE-03): a case handed back a second time goes to the team-leader review list, not the rep's queue. It is a backlog rule only and is not shown as a sample row.
- Case-history view for team leaders: a later consideration, not a Phase 1 story and not shown. It would need a new screen and a read-only reviewer role, and it overlaps with the one-screen history summary (SUM-01).
- Customer confirmation and due-date message (MSG-01): Should, first to drop.
- Manager live view (REP-02) and one-screen history summary (SUM-01): Should, first to drop.
- Close and hand-back by the receiving team (RTE-03): a note on the hand-off screen only. It is post-hand-off and not yet on the signed-off To-Be map (open item).
- Non-screen needs: the data store with its fallback (DAT-01) appears only as an annotation. Role-based access (ACC-01) is shown on the sign-in screen and the role label.
- Identity check items on the verification screen are examples. The real list is taken from the bank's documented check, whose name and location are unconfirmed (a flagged assumption). Daniel Okoye has accepted recording the items ticked, never the answers, with the user ID, time and check version.

## Review log

Walkthrough questions (text walkthrough with Gareth and Priya, 10 Dec 2026):

- [x] Is any key step missing? Gareth: the path makes sense, with no missing step. Priya: one gap, where the receiving team accepts a case, now covered by receiving roles in ACC-01 (the receiving role's own screen is not in this prototype).
- [x] Does the exception path make operational sense? Gareth and Priya: yes. Gareth asked for a promise-past-due count, case age on the review list and a visible vulnerability indicator (the indicator is a later consideration).
- [x] Would a representative have enough context if this case is routed? Gareth: yes, the verified flag, what the customer was told and the vulnerability indicator were what he wanted. Priya: the context pack is enough for a receiving team.

| Finding | Raised by | Change to prototype | Backlog updated (story ID or "no change") |
|---|---|---|---|
| Identity check items: take them from the bank's documented check; Daniel confirms the ticked-items record is acceptable | Gareth, then Daniel | Hint and annotation reworded; the audit line now also records the check version (example). Daniel accepted the ticked-items record, and asked for user ID, time and check version | PRO-01: record holds items ticked, user ID, time and check version (no re-estimate) |
| Promise due: is the outcome manual, and what legacy-data dependency exists? | Gareth | Hint and annotation say the rep records it by hand; pre-fill is optional and depends on the legacy database exposing payment status | No change (PRO-03 is rep entry; pre-fill is the first cut) |
| Review list should show the age of each case | Gareth | "Age on list" column added to both review tables; annotation updated | REP-01: new acceptance criterion, no re-estimate (recorded in the backlog notes change log) |
| Hand-backs should appear in the weekly summary | Gareth | None; already shown as closed and handed-back counts | No change (REP-01 already covers it) |
| Vulnerability indicator visible in the queue before dialling, with no balance | Gareth; Priya asked to remove it from the queue | Queue marker removed. It stays as a "later consideration" annotation; Daniel has no policy or flag source. The hand-off context pack still carries the indicator | RTE-01: indicator is entered by the rep. Queue marker deliberately not added |
| Only 1 working day confirmed; 2 working days compliance is Daniel's to confirm | Gareth, then Daniel | Hand-off screen, review list and annotation show 2 days as confirmed by Daniel as the default, a flagged assumption | RTE-02 wording corrected, no change to what is built |
| "No balance before verification" should be a testable criterion | Priya | Queue annotation states it | REM-01: queue shows no balance or account details. EXC-01: test added for the unverified case |
| Where does the receiving function accept a case? | Priya | Hand-off annotation and Not shown list say the receiving team's screen sits outside the rep portal | No change (RTE-02 records the acceptance) |
| Who accepts a case, and who is the escalation owner? | Priya, then Gareth and Daniel (14:01 and 14:05) | Hand-off, sign-in and review-list annotations show receiving roles by function: any team leader on the collections side (Gareth escalation owner), compliance side and Finance holders named by Daniel. Exception log has an "Accepted by" column | ACC-01: three receiving roles by function, access only to routed cases. RTE-02: acceptance by the role, accepted-by in the audit entry, max-hold, pause and escalation owner as separate settings per route. RTE-03: hand-back reason mandatory. REP-01: accepted-by in the exception log. No re-estimate |
| Finance route has no maximum hold | Daniel (14:06) | Maximum hold line on the hand-off screen shows Finance 2 working days as a flagged assumption | RTE-02: Finance default 2 working days, a flagged assumption that may prove shorter |
| Count promises past due with no outcome recorded, because manual outcome entry may be skipped | Gareth | Row added to the weekly summary and its annotation | REP-01: new acceptance criterion, no re-estimate |
| Should a team leader be able to open a case's full history? | Priya | None. Left out of Phase 1 as a later consideration; no safe scope remains after the Should items | No change (AUD-01 and ACC-01 unchanged) |
| Should a second hand-back go to the team-leader review list? | Priya | None; a backlog rule only, using the existing review list | RTE-03: new acceptance criterion, no re-estimate |
