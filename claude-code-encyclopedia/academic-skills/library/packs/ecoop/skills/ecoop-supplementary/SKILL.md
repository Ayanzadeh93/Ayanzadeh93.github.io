---
name: ecoop-supplementary
description: Use when preparing ECOOP supplementary material and planning the cut from an unlimited submission to 25 LIPIcs pages. Anonymous, self-explaining, worth opening. Does not package for evaluation.
---

# ECOOP supplementary

Use this for two jobs: the supplement now, the cut later.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## The supplement weighs

New in 2027: authors should submit anonymous supplementary material, and reviewers may take the presence **or absence** of suitable material into account. It is not a requirement, and its shape varies among papers. An artifact that substantially supports the claims should be included. It need not be as polished as for artifact evaluation.

Absence therefore needs a reason that a reviewer can see. Write one sentence in the paper: "All proofs are in the paper. There is no implementation".

| Paper has | Supplement has |
|---|---|
| Theorems | Full proofs, or the development with a map |
| Tool | Binary or container, examples from the paper |
| Corpus | Table, labels, scripts |
| Benchmarks | Raw data, plots script |
| User study | Instruments, anonymized answers if permitted |
| Pearl | Runnable code of the pearl |

Reviewers are under no obligation to review it. The paper stands alone.

## Ten minutes

Assume the reviewer gives it ten. First file: `README` with one page. What is here, which claim each part supports, the fastest thing to try, and expected output. A folder of 300 files without this has the weight of absence.

## Anonymous

Same rules as the paper. External links are discouraged and, if used, must be fully anonymized, also in copyright statements, and nobody may track visitors.

```bash
D=supplement; test -d "$D" || { echo "STOP: no $D folder"; exit 1; }
grep -RInE 'Copyright|@author|Author:|Maintainer|\(c\) ?20' "$D" | head
grep -RInEi '/home/[a-z]|/Users/[A-Za-z]|[a-z0-9._-]+@[a-z0-9.-]+\.(edu|com|org|de|fr|uk|it|nl|se|dk|ch)' "$D" | head
find "$D" -name '.git' -o -name '.DS_Store' -o -name '*.vo.aux' -o -name '*.glob' -o -name 'Thumbs.db' | head
find "$D" -name '*.pdf' | while read -r p; do pdfinfo "$p" 2>/dev/null | grep -E '^(Author|Creator): +[^ ]' | sed "s|^|$p |"; done
```

Compiled files hold paths too. Build the supplement from a clean export in a container whose user is called `user`.

## The cut to 25

The final version may have at most 25 pages in LIPIcs, references not included. Submissions may be in LIPIcs, PACMPL, or TOPLAS layout, so measure now. If the draft pours into 34 LIPIcs pages, mark in the source what would go:

```latex
\newif\iflong \longtrue          % \longfalse for the camera-ready rehearsal
\iflong ... full proof of case T-App ... \else (see the full version) \fi
```

Candidates, in order: routine proof cases, complete rule figures that repeat known systems, second and third case studies, per-program tables, extended comparison with rivals that no reviewer named. Never: the failing program, the changed premise, assumptions, programs that lose.

A long version can live on arXiv or grow into the TOPLAS extension. Cite it from the final paper and not from the submission.

## Output

```text
[ECOOP supplement] parts <list>, README one page, fastest thing <minutes>
[Absence justified] <sentence> / not needed
[Anonymous] text, paths, compiled files, PDFs, links: clean
[LIPIcs rehearsal] <n> pages, marked for cutting <n>
[Never cut] failing program, premise, assumptions, losers
[Long version] <where later>
```

## Reverify each cycle

- The sentence on presence and absence, the 25 pages, permitted layouts.
