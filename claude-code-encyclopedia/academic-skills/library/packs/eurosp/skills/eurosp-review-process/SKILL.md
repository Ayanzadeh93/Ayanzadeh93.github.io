---
name: eurosp-review-process
description: Use when interpreting the EuroS&P two round review, early rejection, accept or reject decisions, shepherding and desk rejection grounds. Does not estimate odds.
---

# EuroS&P review process

## Rounds

1. First round: the committee rejects submissions with no prospect of acceptance; the rest continue. Early rejects are told on 28 January 2027.
2. Second round: includes a rebuttal in which authors may be asked to answer questions from the committee, if any. The response feeds the final decision.

## Outcomes

- **Accept**, possibly after minor changes overseen by a shepherd.
- **Reject.**

No major revision category appears. The pages read on 2026-12-07 state no reviewer count, score scale or acceptance rate.

## Ways to lose before the science is judged

| Ground | Wording in the call |
|---|---|
| Out of scope, no security or privacy link | may be desk rejected |
| Below the quality expected | chairs' discretion |
| Poor anonymization | may be rejected without review |
| Page or format violation | can be grounds for rejection without review |
| Wrong conflicts | subject to immediate rejection |
| Over seven papers for an author | the excess rejected |
| Undisclosed overlap or duplicate submission | rejection |
| Harms not discussed in the body | may result in rejection |
| Incomplete registration | may be rejected |

## Surviving round one

The first round cuts papers without prospect. Early reviewers decide quickly on whether the threat model is believable and the headline claim supported. A paper whose best evidence appears on page 11 after six pages of background is at risk. Put a result summary table within the first three pages.

## Pre-review yourself

Assign three colleagues:

- one tries to show the adversary assumption is unrealistic;
- one finds the cheapest bypass of the defence or the trivial explanation of the measurement;
- one reads only the ethics section and asks what happened to real users.

Fix, or write the limitation.

## After an early reject

Keep a one-page note per paper: which doubt was fatal, what evidence would remove it, how many weeks that costs, and which venue's deadline allows it. Reviews received in late January leave time to repair a measurement or add an adaptive attempt before spring deadlines elsewhere, but not to rebuild a threat model. If two reviewers disbelieved the same assumption, change the assumption or the evidence for it before anything cosmetic. Do not resend the unchanged PDF; security committees overlap heavily and a familiar reader will notice.

## Reading reviews

Label each comment as decision-driving, answerable fact, requested work, or taste. Questions listed explicitly for rebuttal come first; they show what the committee has not settled.

## Triage after round one

| Reviews say | Likely repair | Honest cost |
|---|---|---|
| Attacker too strong | weaker-position experiment | weeks, may fail |
| Sample unrepresentative | new vantage points or seeds | a new collection cycle |
| Unclear contribution | rewrite the first three pages | days |
| Harm not addressed | approvals, disclosure, a body section | cannot be added after the fact for experiments already run |

The last row is the one to check before any experiment starts, because no amount of later writing changes what was done to real systems or people.

## Awards

Outstanding papers are selected by the committee, with finalists and winners announced at the symposium.

## Output

```text
[Stage] round one / rebuttal / decided
[Decision drivers] <list>
[Desk-level exposure] <items> / none
```

## Reverify each cycle

- Round structure, outcome categories, rejection grounds.
