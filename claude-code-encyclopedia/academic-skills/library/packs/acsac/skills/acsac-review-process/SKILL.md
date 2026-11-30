---
name: acsac-review-process
description: Use when ACSAC early rejection, reviews, or one of three outcomes arrives. Reads reviews by usefulness and plans a month of minor revision. Does not draft the response.
---

# ACSAC review process

Use this when mail arrives.

Call: https://www.acsac.org/2026/submissions/papers/

## Two rounds

Round 1 ends with early rejection where there is strong consensus. The reviews come with it, so that the paper can go elsewhere. Round 2 adds reviewers. At its end authors who advanced may respond to questions and comments. Then discussion, and one of three outcomes:

- **Accepted.**
- **Minor revision**: conditionally accepted, if the required improvements are made in the window and approved. A shepherd guides it. Requirements may include experiments that are feasible in that time. Most are expected to succeed. Some may fail.
- **Rejected.**

## Reading

Reviewers have seen whether you declared artifacts, and perhaps the repository. Comments on them count.

| Comment | Root | Do |
|---|---|---|
| "Who would use this?" | Users not named | Strongest objection here. Evidence of use |
| "Lab only" | No realistic setting | The shadow deployment, if you have it |
| "False positives" | Base rate | Per person per day |
| "Windows already does this" | Built-in alternative missing | Compare, or explain |
| "Adaptive attacker" | | What you tried |
| "R+R only re-runs" | No extension | Point to it |
| "LLM statement incomplete" | Desk-rejection territory | Correct at once, through the chairs |
| "Ethics" | | Facts |
| "Could not open artifact" | | Repair, tell chairs |
| "Novelty" | One criterion of five | Others may carry it |

For R+R papers "no novelty" contradicts the call: they are held to scientific standards, not to a new mechanism. Say so calmly.

## Planning a minor revision (a month)

Day 1: list, with the shepherd. Day 3: agree on what satisfies each item. Days 4 to 20: experiments. Day 22: draft with changes marked. Days 23 to 28: shepherd's time. Day 29: final. Artifact evaluation overlaps from the second week: another person.

Everything is handled anonymously in the system.

## Rejected

Early: the deadline calendar of mid-July leaves NDSS's and USENIX Security's later cycles, AsiaCCS in the end of August, and others. Late: September. Choose by root: if "who would use this", the applied reader was not convinced, and a research venue may be better, or a case study next year.

## Output

```text
[ACSAC stage] early reject / response / minor / accept / reject
[Root of deciding comment] use / realism / alarms / alternative / adaptive / other
[Compliance issue] LLM, ethics, artifact: none / act today
[Minor plan] items <n>, experiments <n>, shepherd agreed <date>, artifact person <name>
[Next venue] <x>
```

## Reverify each cycle

- Outcomes, the revision window, and what reviewers see of artifacts.
