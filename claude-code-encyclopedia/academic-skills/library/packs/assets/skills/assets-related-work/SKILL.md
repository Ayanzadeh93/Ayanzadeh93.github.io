---
name: assets-related-work
description: Use when writing ASSETS related work. Covers ASSETS, TACCESS, CHI accessibility, and W4A, and keeps self-citations in the third person without hiding the reference. Does not survey all of HCI.
---

# ASSETS related work

Use this for the literature section. The reading list can start in `skills/shared/literature/`.

## What to retrieve

Keep a paper only if you can finish "they do not do this." Search in this order:

1. ASSETS, about the last five years, on the same barrier.
2. TACCESS on that barrier.
3. CHI accessibility and W4A if the setting is general HCI or the web.
4. The system or study this paper extends, including the authors' own prior work.
5. One foundational citation. Not a history of disability.

A vision or NLP paper counts only when the access claim depends on it.

## Citation under anonymous review

ASSETS 2026 says to anonymize the paper, the supplement, and the video. It also says not to anonymize the references themselves. Cite the authors' own papers in the third person. "Our ASSETS 2024 paper" identifies them. "Martin et al. showed" does not, if that citation is real.

Do not replace an author name with "Anonymous" in the bibliography. Reviewers need the prior work.

Verify every kept citation. If you cannot open it, mark it unverified.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Our previous study" or a named lab URL | Anonymity failure | Third person, and remove the URL |
| Bibliography anonymized | Reviewers cannot check the prior work | Restore the real citations |
| No ASSETS or TACCESS paper on the same barrier | The section is the wrong field | Search those venues before CHI |
| "We are the first" with no search note | Unsupported | Name the query or delete "first" |

## Output

```text
[ASSETS related work] ready / gaps
[Closest paper] <citation> — does not: <one clause>
[Self-cites in third person] yes/no
[Bibliography anonymized] no / yes, restore it
[Unverified] <list or none>
```

## Reverify each cycle

- The current anonymization rule for self-citation. The 2026 page is https://assets26.sigaccess.org/technical_papers.html
- Whether a supplement may contain a non-anonymous link. Assume it may not.
