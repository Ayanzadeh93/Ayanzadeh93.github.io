---
name: acsac-topic-selection
description: Use when deciding whether work is applied enough for ACSAC, as regular, R+R, case study, or other contribution. Tests who would use the result. Does not prepare files.
---

# ACSAC topic selection

Use this first. The newest call found was for December 2026 (Los Angeles, 7 to 11 December). The 2027 pages did not exist on 29 November 2026.

Call: https://www.acsac.org/2026/submissions/papers/

## Who uses it

ACSAC asks for novel contributions in any aspect of applied security, results demonstrably useful for improving cybersecurity, and lessons from practical applications. Name three people:

- an operator who would change a setting or procedure
- a builder who would change code or design
- a researcher who would reuse the artifact

If none can be named, the work belongs elsewhere. If all three can, put them in the introduction.

"Demonstrably" matters. Useful is what someone was shown to do with it, or what a measurement on real systems shows they could.

## Forms

| Form | What | Notes |
|---|---|---|
| Regular paper | Novel applied research | 11 pages + 5 |
| R+R paper | Reproduction or replication, title prefix `R+R:` and a box | Same standards, same committee, in the proceedings |
| Case study | A talk by practitioners. One paragraph by mail. Not in the proceedings | https://www.acsac.org/2026/submissions/case_studies/ |
| Poster or work in progress | 2 pages, not anonymous | https://www.acsac.org/2026/submissions/posters/ |
| Artifacts competition | Published artifacts with impact, at least some years old | https://www.acsac.org/2026/submissions/artifacts_competition/ |
| Hard topic | Theme across forms. In 2026: security and privacy of agentic systems | https://www.acsac.org/2026/submissions/hardtopic/ |

## R+R in one test

Not enough: running the authors' artifact, or re-implementing their method. Needed: assessing, clarifying, and **extending** findings and limits. Ask what a reader of the original would now do differently. Good targets are results that others build on, defences that are deployed, and numbers everyone quotes.

## A week's test

Before writing, spend a week as one of the three users. Install what you built on a machine you did not prepare, on a day when you have other work. Write down each time you were stuck, each thing you had to guess, and the moment you would have given up. If you would have given up, so will they, and the reviewers will sense it. The list becomes the paragraph on cost of use, or the plan for another month of work.

## Too short is also a ground

The chairs desk-reject papers without enough content, and those outside the topics.

## Others

| The paper | Consider |
|---|---|
| Deep new attack class | USENIX Security, S&P, CCS, NDSS |
| Intrusions and malware | RAID, DIMVA |
| Theory of security | CSF |
| People's behaviour | SOUPS, CHI |
| Privacy technology | PETS |
| Industrial control only | ICSS workshop, at ACSAC |
| Deployed system with lessons | ACSAC first |

## Output

```text
[ACSAC fit] regular / R+R / case study / poster / competition / elsewhere <venue>
[Operator] changes <x> · [Builder] changes <x> · [Researcher] reuses <x>
[Demonstrated by] <x>
[R+R: reader would now] <x>
[Hard topic] fits: yes/no
```

## Reverify each cycle

- The 2027 call, its forms, and the hard topic.
