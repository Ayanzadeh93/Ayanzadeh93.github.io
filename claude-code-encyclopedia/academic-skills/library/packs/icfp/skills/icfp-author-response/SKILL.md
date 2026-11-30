---
name: icfp-author-response
description: Use when writing the ICFP response of 19 to 22 April or the mandatory cover letter for the revision. Uses programs and steps, presents no new proofs of claimed results. Does not extend.
---

# ICFP author response

Use this with the doubts already tested.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Response: what may be in it

Four days, at least 96 hours. No length is given: check HotCRP. Anonymous. One prohibition is special: proofs of results claimed in the paper, that were not presented at submission, may **not** be presented now. Clarifying a proof that was there is fine: file, lemma, step.

So for "Theorem 5 is not proved":
- It was in the scripts: "src/Soundness.agda, `preservation`, line 212, case β-force."
- It was in the appendix: page.
- It was nowhere: say so, and withdraw the claim or name it a conjecture.

## Reply with something that runs

```text
R2: "does `fuse` hold when f is not strict?"
No. With f = const 0 and the second list undefined the left side is 0 and the right side
diverges. Section 4 assumes f strict in its second argument (line 388), but Fig. 6 and the
abstract do not say so. Both will. Examples 1-5 use strict f; Example 6 does not, and it is
correct for another reason (the list is finite and total).
```

Invented. What to copy: short answer first, a term anyone can type, where the paper says it, where it fails to, and the consequence for examples.

## Order

1. Correctness.
2. "Why not encode": the encoding, and where it breaks.
3. Prior art: relation.
4. The outsider's questions, answered as you would speak.
5. Category, one line.
6. Typos: "thank you, fixed".

Do not explain how interesting the subject is. Do not attack the taste of somebody who found a pearl dull: ask yourself on which page.

```bash
T=response.txt; test -s "$T" || { echo "STOP: $T is missing or empty"; exit 1; }
wc -w "$T"
grep -nEi 'our (previous|earlier|prior)|github\.com|https?://|we (develop|maintain|designed) ' "$T" && echo "LOOK: identity or links"
grep -nEi 'we (have )?(now|since) (proved|proven|completed|finished|mechani[sz]ed)' "$T" && echo "LOOK: proofs missing at submission may not be presented"
grep -nEi 'clearly|obviously|trivially|it is easy to see' "$T" && echo "LOOK: show it"
```

## Cover letter, 1 June

Its absence is a ground for rejection. Make it easy to confirm in ten minutes:

| # | Mandatory revision (verbatim) | What changed | Section, page, line | In the diff at |
|---|---|---|---|---|

Then optional ones, then other changes. Attach the **PDF diff**. Where a claim became weaker, show the old and new sentence next to each other. If an item was interpreted, state how.

Read it as a tired reviewer: is it possible to tick each row without opening the paper? Then it is good.

## Output

```text
[ICFP response] correctness <n>, encodings <n>, prior art <n>, outsider <n>
[Runnable answers] <n> · [Claims withdrawn] <n>
[New proofs of claimed results] none
[Cover letter] mandatory <n of n>, weaker claims shown <n>, PDF diff attached
[Identity] clean
```

## Reverify each cycle

- The rule on proofs, response hours, letter and diff.
