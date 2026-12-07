---
name: aistats-supplementary
description: Use when organising AISTATS appendices and supplementary files: what may follow the references in the PDF, separate PDF or ZIP uploads, consistency and anonymity. Does not shorten the main text for you.
---

# AISTATS supplementary

## The 2027 rules

- Appendices have no page limit.
- Supplementary material was due with the full paper; there was no later date.
- It could be appended to the main PDF after the references, the AI Use Statement and the checklist, or uploaded separately as one PDF, or as a ZIP for other formats and multiple files such as code or videos.
- It is the authors' job to keep supplement and paper consistent; a separate file must not be an updated version of an appended one.
- Reviewer guidance says that where appended and separately uploaded material conflict, the reviewer may resolve it as they see fit.

## Appended or separate

| Material | Better location | Reason (advice) |
|---|---|---|
| Proofs of stated theorems | appended | cross-references stay clickable |
| Extra figures and tables | appended | reviewers find them while reading |
| Code, configurations | ZIP | needs to run |
| Videos, large outputs | ZIP | not renderable in a PDF |
| A second copy of the appendix | nowhere | creates conflicts |

## An appendix people can navigate

Open with a one-page index: each appendix section, the claim it supports, and the page. Restate a theorem before proving it, with the same number as in the body. Use a restatable theorem environment so the two copies cannot drift.

```latex
\usepackage{thm-restate}
\begin{restatable}{theorem}{mainrate}\label{thm:main}
Under Assumptions 1--3, ...
\end{restatable}
% in the appendix:
\mainrate*
```

Check that the package is compatible with the conference style before relying on it.

## What must stay in the body

The claim, its assumptions, the idea of the proof, and the evidence behind the headline result. The page rule makes the appendix unlimited, but a reviewer scoring soundness may not read all of it.

## Anonymity in files

```bash
Z=supplement.zip
command -v unzip >/dev/null 2>&1 || { echo "STOP: unzip is not available"; exit 1; }
unzip -tq "$Z" >/dev/null 2>&1 || { echo "STOP: $Z cannot be read as a zip"; exit 1; }
unzip -Z1 "$Z" | grep -E '\.git(/|$)|\.Rhistory|\.RData|\.DS_Store|\.ipynb_checkpoints'
unzip -p "$Z" 2>/dev/null | grep -aoiE '/(home|Users)/[a-z0-9_.-]+|[a-z0-9._-]+@[a-z0-9-]+\.[a-z.]+' | sort | uniq -c | head
```

R users should note history files and saved workspaces. Notebook output cells often print home directories.

## Links

The reviewer page tells reviewers to treat external links with caution and calls opening GitHub code optional. Put what matters in the upload. In rebuttal text, external links were not allowed at all.

## Output

```text
[Appendix] index present yes / no, restated theorems consistent yes / no
[Separate upload] PDF / ZIP / none
[Duplicate or conflicting content] <list>
[Identity traces] <list>
```

## Reverify each cycle

- Whether a separate supplement deadline returns.
