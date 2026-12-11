# Smart-Recovery Phase 1: Executive Briefing

State of the Product briefing for senior leadership, structured with the Pyramid Principle: the recommendation first, then three reasons (why act now, why this scope, why it is safe to approve).

## Links

- Slide deck (Google Slides): [Smart-Recovery Phase 1 — Executive Briefing](https://docs.google.com/presentation/d/11NQ04jTq3ZbXwb1POzqk3leNayrDGKtaU3-yBEfjrII/edit?usp=sharing)
- Slide export: [Smart-Recovery Phase 1 — Executive Briefing.pptx](<./Smart-Recovery Phase 1 — Executive Briefing.pptx>)

## Deck structure

| Slides | Group | Purpose |
|---|---|---|
| 1 | Recommendation | The decision, the scope and the three reasons |
| 2–3 | Why act now | Discovery evidence and the value case |
| 4–6 | Why this scope | Scope and exclusions, To-Be workflow, delivery readiness |
| 7–9 | Why it is safe to approve | Adoption risks, success measures, the ask and next step |
| 10–12 | Appendices (not presented) | A: assumptions and owners. B: cost tier mapping. C: full To-Be map |

## Speaker notes

Each slide lists the one message the audience should take away, then what to say. Appendices A–C are backup for questions and have no speaker notes.

### Slide 1

**Message:** Approve the Phase 1 scope today. The cost gets confirmed before any money is released.

Thank you for your time. I'm asking you to approve one thing today: the scope of Phase 1. That is 14 must-have stories, 52 points of work. I'm not asking you to approve a cost figure.

There are three reasons. One: the problem is real, and we can't see it. Two: the scope is small and has a clear cut order. Three: it is safe to approve, because no money is released until Priya re-estimates the work.

One thing to be upfront about. Phase 1 won't pay for itself in cash in Year 1. Its value is control, and I'll show you how we'll measure it.

### Slide 2

**Message:** The problem is real, and managers can't see it.

Start with the evidence. Across more than 100,000 accounts and 50-plus reps, about 14% of follow-ups are missed. That figure is indicative.

Look at why. 14.8% of activities have no follow-up date at all. 12.9% end with the next action unclear. Reps log in spreadsheets on a 20-year-old system.

So this is a visibility problem as much as a volume problem. A manager can't tell where work is going.

I should be honest about the limits: this is provisional evidence, and we haven't interviewed customers. Some blank dates are also legitimate, for example a paid account.

### Slide 3

**Message:** Fund Phase 1 for measured control, not for Year 1 cash.

Now the money, and I'll be straight. Take reminders as the worked example. Build cost £45k, Year 1 cost £55k, cash benefit £12k. That is a return of minus 77%. These are Week 1 estimates and have not been re-estimated.

So I'm not making a payback claim. Self-service looks positive on paper, but it rests on assumptions we haven't validated, so it waits.

What Phase 1 buys is a measured baseline, an audit trail tied to named users, and the evidence for one decision at month one: whether self-service deserves a re-estimate. Every improvement is a hypothesis we test, not a promise.

### Slide 4

**Message:** Phase 1 is deliberately small, and I can explain why it is this size.

Here is what's in. Reminders, promises captured by the rep, one status list, an audit and exception log, and hand-off with context. Together they close the loop on a missed follow-up.

Three should-have items go first if we need to cut: the customer message, the history summary and the manager dashboard.

What's out: customer login and self-service, payment plans, and anything on hardship, legal or fraud beyond flag and hand-off. We also don't replace the legacy database.

Why this size? Our first estimate was about 17 points. It grew to 52 once we counted the data foundation and the full hand-off flow. This is the honest size, not the optimistic one.

### Slide 5

**Message:** Every exception ends with an owner. Hard cases are handed off with context, never dropped.

This is the journey. The main path is simple: a reminder fires, the rep verifies and records a promise, and on the due date the outcome is recorded.

The exceptions matter more. If a rep can't resolve a case, they hand it off with a reason. Contact pauses until the receiving person accepts it, and the system logs who accepted it, when, and why.

If nobody accepts within the maximum hold, it escalates. Collections gets one working day, compliance and finance get two. Those two-day limits are assumptions we've flagged.

If a customer doesn't respond after three attempts over five working days, a team leader reviews the case. A case handed back twice goes to that same review, so it can't bounce between teams.

The close-and-hand-back step is in the backlog and prototype but not on the signed-off map. The full map is in Appendix C.

### Slide 6

**Message:** The delivery team can start now, and I'm honest about the risk.

Delivery is ready to brief. There are 17 stories across 6 epics, each with acceptance criteria and dependencies in Jira. There's also a clickable prototype of 14 screens, each tagged to its stories.

The biggest risk is the data store, DAT-01, at 8 points. It has a fallback plan.

On confidence: this may not fit in about two weeks for a junior team. We have no confirmed velocity, so the sizes are relative effort. If we run short, we cut in a fixed order: reporting, then the customer message, then the history summary, then the payment pre-fill. After that, the must-haves aren't guaranteed.

### Slide 7

**Message:** The adoption risks are named and mitigated, and the weak spots are visible.

Every project has teething problems, so here are ours.

Reps may bypass the tool, so the promise form is short and there's a single status list. Reminders could be noisy, so they fire only on open cases with a date. Team leaders could ignore the log, so they get a weekly summary and a review list. Finance and compliance could slow us down, so the audit trail exists from day one.

The fifth risk is customers misreading messages. The fix is a Should item, so it only exists if we build it. I'd rather tell you that than hide it.

Two operational objections. Manual entry adds keying, so the weekly summary counts promises past due with no outcome recorded. And "whoever is free" could accept a case, so acceptance is limited to team-leader-level roles, with the user logged.

### Slide 8

**Message:** We agree how success is measured before we start, and every threshold is a proposal.

How will we know it works? We compare month one against the Week 1 baselines, on the same population.

Missed follow-ups go from 14% to about 10.5%. That's a 25% relative cut, not 3.5 points. It rests on an assumption we haven't validated. Spreadsheet reconciliation goes from 14.7% to about 8.8%.

Follow-up dates present has a 95% threshold. That is Gareth's judgement, not a figure derived from data. We read it next to the count of promises past due with no outcome.

Promises made versus kept has no baseline, so month one sets it.

If the measures are met, Priya brings a re-estimate request for self-service. Daniel reviews the evidence and compliance readiness, and leadership decides. That's a later consideration, not a commitment.

### Slide 9

**Message:** Approve the scope today. Funds are released only after the re-estimate gate.

Here's the ask. Approve the Phase 1 scope: 14 must-have stories, 52 points, with the 3 should-haves as the first to drop.

Priya re-estimates before build starts and before any funds are released. Daniel is the proposed approver for cost and compliance readiness, and he still has to confirm. I can't give a date yet, because the estimate needs the delivery team's velocity and rates. The date is set once the team is confirmed.

The safety net: if the re-estimate comes in more than 20% above the Week 1 tiers, it comes back to you. Dropping the should-haves absorbs a rise of up to about 25%. That is headroom, not a cost claim, and it assumes cost tracks points, which isn't proven.

If you approve today: the team is confirmed, Priya re-estimates, Daniel reviews at the gate, funds are released, and we build in priority order. A month later, we test the measures on slide 8.
