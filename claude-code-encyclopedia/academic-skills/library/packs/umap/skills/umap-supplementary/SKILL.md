---
name: umap-supplementary
description: Use when choosing what to place in the paper and what behind an anonymous external link for UMAP review, given that appendices count toward the page limit. Does not restructure the paper for you.
---

# UMAP supplementary

## There is no free appendix

For long and short papers, figures, tables, proofs, appendices and acknowledgments all count in the 8 or 4 content pages. Only references sit outside, up to 2 pages. The call recommends that supplementary material be linked to an external source with an anonymised link.

## What goes where

| Item | In the paper | Behind the link |
|---|---|---|
| Primary measure and its wording | yes | |
| Full questionnaire | short mention | yes |
| Interface the participants saw | one annotated figure | all screens |
| Interview guide | themes | yes |
| Hyperparameter grid | chosen values | full grid |
| Proof of a modeling property | statement and idea | long derivation |
| Ethics approval | statement | redacted letter if useful |
| Prompts | key instruction | full text |

## Write as if the link will not be clicked

The pages read on 2026-12-07 do not say that reviewers must open external material. Every conclusion has to follow from the PDF.

## Making the link safe

- Use an anonymising service, not your own account with the name removed from the README.
- Check commit history, file paths inside notebooks, document properties of PDFs and office files, and logos in screenshots.
- Interface screenshots frequently show the research group's name in a header or URL bar.
- Participant quotes in interview files must be de-identified; so must the interviewer.
- Do not link a non-anonymous preprint from anywhere in the review materials.

```bash
D=supp
[ -d "$D" ] || { echo "STOP: folder $D not found"; exit 1; }
grep -rInE '/Users/[A-Za-z]+|/home/[a-z]+|@[a-z0-9.-]+\.edu|university of [a-z]+' "$D" | head
command -v pdfinfo >/dev/null 2>&1 || { echo "STOP: pdfinfo missing, PDF authors not checked"; exit 1; }
find "$D" -name '*.pdf' | while read -r f; do pdfinfo "$f" 2>/dev/null | grep -E '^Author: +[^ ]' | sed "s|^|$f |"; done
```

## One README, short

List each file with the section of the paper it supports. State what a reader can run in a few minutes. Do not put new results there; reviewers evaluate the submitted version and what the official process supplies, and unreported extra findings only raise the question of why they are not in the paper.

## Demos differ

Demo submissions add one unpublished extra page of technical requirements, and may point to a screencast of at most 5 minutes on Vimeo or YouTube or to code. Demos are not anonymised.

## Doctoral consortium

That package is one PDF with its own parts; its research description is 4 pages plus references.

## Output

```text
[In PDF but movable] <items>
[Outside PDF but essential] <items>
[Link] anonymous service yes / no
[Leaks] <list or none>
```

## Reverify each cycle

- Counting rules and the external-link recommendation.
