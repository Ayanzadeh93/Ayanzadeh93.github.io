---
name: assets-review-process
description: Use when reading ASSETS reviews before any rewrite. Separates a factual error, a missing access study, and a preference. Does not draft the rebuttal.
---

# ASSETS review process

Use this when the reviews arrive and before `assets-author-response`.

ASSETS 2026 snapshot: reviews go out and the rebuttal opens on 3 June 2026, and the rebuttal closes on 10 June 2026, Anywhere on Earth. Confirm the window. It is days, not a new study cycle. https://assets26.sigaccess.org/technical_papers.html

## How to read a review

Mark each comment as:

- Factual. They misread who took part or which technology you used.
- Missing evidence. The claim needs a person, a version number, or a failure case you do not have.
- Clarity. A figure or a quote they could not follow.
- Preference. They wanted a different community or a different system. Answer only if it is one sentence.

A comment that people should have been cured, or that a disability is the problem to be removed, is not missing evidence. Do not redesign the study around it. You may correct the frame if it changes what the paper claims.

Sort missing evidence that touches the abstract above everything else.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Starting a new user study inside a one-week rebuttal | The study will not be real | Say what you already have |
| Treating a preference as a required experiment | The response answers the wrong thing | Leave it, and say why |
| Ignoring a reviewer who confused a scan with a user study | The error stands | Point at the method |
| Adding names or a public demo URL to persuade a reviewer | Anonymity break | Keep the response as anonymous as the paper |

## Output

```text
[ASSETS reviews] <count>
[Can change the decision] <ids>
[Missing evidence] <ids>
[Leave unanswered] <ids and why>
[Rebuttal window confirmed] yes/no
[Next skill] assets-author-response
```

## Reverify each cycle

- The rebuttal open and close, and the timezone.
- Whether a PDF revision is allowed or only a response.
- How many words or pages the response may use.
