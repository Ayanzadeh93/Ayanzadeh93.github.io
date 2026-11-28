---
name: iros-related-work
description: Use when writing IROS related work. Covers IROS, ICRA, RSS, and CoRL, and keeps self-citations in the third person. Does not anonymize the bibliography.
---

# IROS related work

Use this for the literature section. The reading list can start in `skills/shared/literature/`.

## What to retrieve

Keep a paper only if you can finish "they do not do this." Search in this order:

1. IROS and ICRA, about the last five years, on the same robot task.
2. RSS if the claim is a scientific result, and CoRL if the claim is a learned policy.
3. The system this paper extends, including the authors' own prior work.
4. One foundational citation. Not a history of robotics.

## Citation under anonymous review

The 2026 call is double-anonymous. Remove names from the title and the PDF. Cite the authors' own papers in the third person. "Our ICRA 2024 system" identifies them. "Lee et al. showed" does not, if that citation is real.

Do not replace bibliography entries with "Anonymous" unless the IEEE RAS rule for that year says to. Reviewers need the prior work. Confirm the RAS double-anonymous page before you delete a self-citation.

Verify every kept citation. If you cannot open it, mark it unverified.

Call: https://2026.ieee-iros.org/contribute/call-for-papers/

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Our previous robot" or a lab URL | Anonymity failure | Third person, and remove the URL |
| No IROS or ICRA paper on the same task | The section is the wrong field | Search those venues before a general ML paper |
| "We are the first" with no search note | Unsupported | Name the query or delete "first" |
| A citation you did not open | The contrast is a guess | Open it or mark it unverified |

## Output

```text
[IROS related work] ready / gaps
[Closest paper] <citation> — does not: <one clause>
[Self-cites in third person] yes/no
[Unverified] <list or none>
```

## Reverify each cycle

- The IEEE RAS rule for self-citation. Do not invent an "Anonymous" bibliography.
- https://2026.ieee-iros.org/contribute/call-for-papers/
