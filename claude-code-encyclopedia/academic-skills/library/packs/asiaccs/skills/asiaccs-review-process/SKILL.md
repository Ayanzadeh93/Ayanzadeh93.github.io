---
name: asiaccs-review-process
description: Use when an AsiaCCS early rejection, reviews, or one of the decisions arrives. Explains who sees reviews when, track chairs, shepherding, and major revision. Does not write answers.
---

# AsiaCCS review process

Use this on arrival of mail from the chairs.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## Stages

1. **Desk check.** Compliance.
2. **Early rejection** on substantially negative first reviews. These authors, and only these, get their initial reviews at that time.
3. **More reviews** for the rest. All of them should be visible at the start of the rebuttal.
4. **Rebuttal**, limited in length. Reviewers are encouraged to update reviews, and may interact through the system afterward.
5. **Decision**: reject, major revision (round 1 only, a small number), shepherd, accept. Track chairs recommend and program chairs decide, possibly with program balance in view.

If nothing arrives on the early rejection day, you have passed it and will see reviews only with the rebuttal.

## Reading by track

Reviewers normally come from one track. A review that asks for things of another community ("no user study" on a kernel paper) may come from a guest. Answer it briefly and kindly.

| Comment | Usually means | Weight |
|---|---|---|
| "Threat model unrealistic" | One cell in the table unsupported | High |
| "Adaptive attacker" | No attack on yourself | High |
| "Ethics" | The committee may reject for this alone | Highest |
| "Artifact link dead" | Fix at once, tell chairs | Highest |
| "Incremental" | Family table without a difference in mechanism | High |
| "Blockchain / ML paper" | Discouraged kind | High, answer with the security consequence |
| "Only N targets" | Sampling | Medium |
| "Writing" | Accessible to generalists? | Medium, shepherd material |
| "SoK gives no insight" | Survey | High |

## Decisions

**Shepherd**: a light process for language and presentation. Approval dates: 4 December 2026, 21 April 2027. Expected to be accepted if done.

**Major revision** (round 1): requirements may include experiments. Due 12 February 2027 on the round 1 server, with a response to reviewers. Papers meeting the requirements will typically be accepted. Further revisions only exceptionally.

**Reject in round 1**: not in round 2. **Reject in round 2**: the call says nothing on next year. Ask.

## After a rejection

Look at which cell of the threat table the reviewers rejected. If none, it was evaluation, and the paper can go out again quickly to ACSAC, ESORICS, RAID, EuroS&P, or USENIX Security's next cycle.

A submission may be withdrawn at any time.

## Output

```text
[AsiaCCS stage] early reject / rebuttal / revise / shepherd / accept / reject
[Ethics or link problem] <none / act now>
[Deciding comment] <x>, threat cell <x>
[Answerable] paper <n>, records <n>, run <n>, not <n>
[Revision] requirements <n>, due 12 Feb, go: yes/no
[Next venue] <x>
```

## Reverify each cycle

- Outcomes per round and the return rules.
