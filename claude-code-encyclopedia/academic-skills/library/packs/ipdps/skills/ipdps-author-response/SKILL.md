---
name: ipdps-author-response
description: Use when answering IPDPS reviewer questions in the rebuttal or writing the cover letter and change list for a revised submission. Does not alter results or run experiments.
---

# IPDPS author response

IPDPS 2027 has two author writing moments: a short response before the first decision (due 3 December 2026) and, for papers marked revise, a revised paper with a cover letter (due 18 January 2027). The pages read do not state a length limit for either.

## Response before the first decision

It answers questions and clarifies. Keep to what is true of the submitted paper plus facts you can state exactly. Lead with the concern that would decide the outcome.

```text
Q (Reviewer B): does the bound assume uniform latency?
A: Yes, Section 3 uses LogGP with one L. Under two-level latency the first term
becomes L_intra log k + L_inter log(p/k); we will state this and mark the case.
```

Check any such formula by hand before sending it.

## Cover letter for a revision

```text
Paper <id>, revised version

Summary of main changes (5 lines)

Reviewer A
 A1 "<short quote>"  -> Done. Section 5.3, Figure 9. Result: <one line>.
 A2 "<short quote>"  -> Partly. We added <x>; <y> is not possible because <z>.
Reviewer B
 B1 ...
Other changes we made and why
```

Number items so the second-round reviewer can check them off. Report new results even when they weaken the story; a hidden regression discovered in round two is worse than a stated one.

## Mark the changes

```bash
OLD=submitted.tex; NEW=revised.tex
command -v latexdiff >/dev/null || { echo "STOP: latexdiff missing; install it or mark changes by hand"; exit 1; }
for f in "$OLD" "$NEW"; do [ -r "$f" ] || { echo "STOP: cannot read $f"; exit 1; }; done
latexdiff --flatten "$OLD" "$NEW" > diff.tex && echo "compile diff.tex for your own check"
```

Whether to upload a marked copy is up to the decision instructions, which the pages read do not describe.

## Anonymity

The review stays double-anonymous through both rounds as far as the call describes the process. No names, no "our cluster at X", no identifying links in the letter.

## When a request is wrong

Disagree once, with evidence: a counterexample, a measurement or a citation. Then offer the clarification that would have prevented the misreading, and put it in the paper.

## Budgeting January

| Week | Work |
|---|---|
| 18 to 31 December | Decide scope, queue long runs |
| 1 to 10 January | Analyse, redraw figures |
| 11 to 15 January | Rewrite, cut to length, write letter |
| 16 to 18 January | Cold read by a co-author, upload |

## Output

```text
[Moment] response / revision
[Items] <n>: done <n>, partly <n>, declined <n>
[New runs] <list, status>
[Identity check] clean
```

## Reverify each cycle

- Dates, limits, and whether a marked copy is requested.
