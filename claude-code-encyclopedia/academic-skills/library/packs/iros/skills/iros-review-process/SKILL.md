---
name: iros-review-process
description: Use when reading IROS reviews before any rewrite. Separates a factual error about the robot from a preference for a different platform. Does not draft a response.
---

# IROS review process

Use this when the reviews arrive and before `iros-author-response`.

Do not assume a one-page CVPR rebuttal. The 2026 call page used here does not state a rebuttal length. Open https://2026.ieee-iros.org/contribute/call-for-papers/ and the year's review instructions before you write anything. If there is no response phase, stop after this skill.

## How to read a review

Mark each comment as:

- Factual. They misread the platform, the simulator, or a table.
- Missing evidence. The claim needs a baseline or a trial count you do not have.
- Clarity. A figure they could not follow.
- Preference. They wanted a different robot. Answer only if it is one sentence.

A comment that a simulation must be rewritten as a field study is missing evidence only if your paper claimed the field. If you labeled the simulator, say so and do not invent a deployment.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Starting a new robot campaign because a reviewer asked | The calendar will not allow it | Say what you already ran |
| Treating a platform preference as a required experiment | The response answers the wrong thing | Leave it, and say why |
| Ignoring a reviewer who confused simulation with hardware | The error stands | Point at the method |
| Adding a public video URL to persuade a reviewer | Anonymity break | Keep the response as anonymous as the paper |

## Output

```text
[IROS reviews] <count>
[Response phase exists] yes/no/not checked
[Can change the decision] <ids>
[Leave unanswered] <ids and why>
[Next skill] iros-author-response or stop
```

## Reverify each cycle

- Whether a response exists, its length, and the timezone.
- Whether the PDF may change during the response.
- https://2026.ieee-iros.org/contribute/call-for-papers/
