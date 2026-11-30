---
name: pets-writing-style
description: Use when writing a PoPETs introduction and body for non-specialists: harm, threat model, guarantee in plain words, claims about populations, and limits. Places mandatory sections. Does not format.
---

# PETS writing style

Use this with the page-1 statement in hand.

Authors: https://petsymposium.org/authors-2027.php

## Audience

Cryptographers, systems people, social scientists, lawyers, statisticians. The introduction should give background and summarize contributions "at a level appropriate for a non-specialist reader". Test with one from another corner.

## Who learns what

Privacy papers become clear when each claim is written as a change in knowledge:

| Party | Before | After | Assuming |
|---|---|---|---|
| Server | Contacts and times | Times within an hour | Not colluding with the network |
| Network observer | Who uses the system | The same | |
| Other users | Nothing | Nothing | |
| Authority with a warrant | All | What server has | Keys deleted daily |

Put it on page 2. A row in which nothing improves is not a weakness. A missing row is.

## Guarantees in words

"(1, 10^-6)-differential privacy" needs a sentence: at which unit (event, user, device), over how long, with what composition, against whom. "Anonymous" needs a set and its size in practice. "Unlinkable" needs between which two things. "Secure" needs a game. "Compliant" needs the article and who says so.

Avoid "users do not care" and "privacy-conscious users". Avoid proof that something "preserves privacy" without party and quantity.

## Attack papers

Say who can mount it, today, at what cost, and what they would do with it. State base rates: accuracy in a closed world of 100 pages says little about an open one. Give true and false positives at a realistic base rate. Finish with the repair, or with the reason none exists.

## Claims of benefit

If the paper claims to benefit a group (activists, survivors of abuse, patients), say how this was validated: interviews, literature, experts. If not, it has to be acknowledged in a limitations section. The instructions say so. Write about such groups as authors of their own needs.

## Structure for twelve pages

1 page statement and contributions, 1 background and who-learns-what, 1 requirements and threat model, 3 design or method, 4 evaluation, 1 discussion of deployment, law, and limits, 1 related work. Adjust, but keep deployment.

## Mandatory sections

Ethical considerations, open science, AI use: at the end in the 2027 template, not counted, required also when there is little to say. AI use has to be disclosed. Omissions are treated like fabrication, as misconduct.

## Proofs

Lengthy proofs: say in the body that there is one, what it shows, and place it in the appendix. The theorem and its assumptions stay in the body.

## Output

```text
[PETS prose] non-specialist reader <who>: could explain <yes/no>
[Who-learns-what table] parties <n>, rows unchanged shown
[Guarantee] unit, time, composition, party: in words
[Base rate] <x> / not an attack
[Benefit claims] <group>, validated by <x> / limitation stated
[Deployment pages] <n>
[Ethics, open science, AI] drafted
```

## Reverify each cycle

- Wording on the first page and on populations.
