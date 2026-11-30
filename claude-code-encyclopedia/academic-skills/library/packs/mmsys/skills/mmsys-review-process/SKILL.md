---
name: mmsys-review-process
description: Use when an MMSys decision arrives: accept, revise and resubmit, or reject. Reads reviews by the stated criteria and counts days to the second deadline. Does not draft the response.
---

# MMSys review process

Use this on the day of the decision.

Call: https://2027.acmmmsys.org/research-track.html

## What reviewers were asked

The page lists technical merit and novelty, experimental validation, and clarity of presentation, under the ACM guidelines for evaluating submissions. Sort each remark under one of the three. The fullest pile tells you what kind of work is ahead: design, experiments, or writing.

## Outcomes in round 1

**Accept.** Camera-ready is months later (19 February 2027 in this cycle). Use that time for the release, not for changing the paper.

**Revise and Resubmit.** An invitation to submit a revision and a response to reviewers by the second deadline. In this cycle: told 24 October, due 19 November. The page does not say who reviews it again or what share succeeds. No author may be added.

**Reject.** Whether a rejected round 1 paper may be submitted fresh in round 2 is not on the page. Ask the chairs.

## Is the revision feasible?

| Request | Typical time | Danger |
|---|---|---|
| Another trace set | 3 days | Results may change order |
| Retune a rival | 5 days | It may win |
| More clips | 1 week with licences | Licence |
| Subjective test | 3 weeks or more | Approval, recruiting |
| Real player instead of simulator | 2 to 4 weeks | New bugs |
| Rewrite of the story | 1 week | None, start now |

Add them up, double, compare with the days left. If it does not fit, choose: do fewer and argue, or withdraw and aim elsewhere. A revision that ignores a request is worse than a withdrawal.

## Typical misreadings

- A QoE formula taken for perceived quality. Show components.
- A simulator result taken for a deployment. Label it.
- "Why not codec X?" Often a request for context. One sentence.
- "Small user study." Report the interval, then ask whether it is enough for the claim.
- "Engineering." State what another builder can reuse.

## Round 2 outcomes

Decision 22 December. The January tracks close on 11 January. A tool, dataset, or demo is possible in that time if it stands by itself. Do not send the rejected paper renamed.

## Output

```text
[MMSys decision] round <1/2> · accept / R&R / reject
[Piles] merit <n> · validation <n> · clarity <n>
[R&R days left] <n> · estimated <n x 2>
[Feasible set] <requests> · [Argue] <requests>
[Go / withdraw] <decision>
[January option] <track, why distinct>
```

## Reverify each cycle

- Outcomes and dates of the two rounds.
