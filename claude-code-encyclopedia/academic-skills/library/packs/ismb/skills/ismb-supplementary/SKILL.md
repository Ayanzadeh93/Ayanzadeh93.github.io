---
name: ismb-supplementary
description: Use when deciding whether an ISMB paper needs a supplement, and preparing the single separate file that OUP publishes as received. Does not move essential methods out of the paper.
---

# ISMB supplementary

## The official attitude

Supplementary material is allowed if absolutely necessary, in the manner of a journal, and the call advises against adding it in general. When used:

- It is a separate file, clearly marked, attached on the EasyChair paper page.
- It is published on the proceedings site beside the article.
- Supplementary material hosted anywhere other than the publisher's site is not supported.
- OUP neither edits nor typesets it. It goes online exactly as sent, so errors stay.
- The abstract has a Supplementary Information heading, used only when applicable.

## Decide item by item

| Item | Paper, supplement or repository |
|---|---|
| The algorithm, enough to reimplement the idea | Paper |
| The main benchmark table | Paper |
| Proof the central guarantee depends on | Paper, or a short sketch there and full text in the supplement |
| Parameter sweeps | Supplement |
| Per-dataset tables behind an average | Supplement |
| Run commands and configs | Repository |
| Large result files | Data archive |

The repository is not a way around the supplement rule: code and data belong there because the call requires them, but additional argument, figures and analysis that a reader needs to judge the paper should be in the article or the supplement.

## Because nobody copy-edits it

Treat the supplement as a published document:

1. Title line with paper title and authors.
2. A one-paragraph contents list.
3. Numbering S1, S2 for figures and tables, each referenced from the main text.
4. Captions that stand alone.
5. No draft comments, tracked changes or leftover template text.
6. Same terminology and dataset names as the paper.

## Cross-reference check

```bash
M=paper.pdf; S=supplement.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
for f in "$M" "$S"; do pdftotext "$f" - >/dev/null 2>&1 || { echo "STOP: cannot read $f"; exit 1; }; done
comm -23 <(pdftotext "$M" - | grep -oE '(Fig(ure)?\.?|Table) S[0-9]+' | grep -oE '(Fig|Table).*S[0-9]+' | sed -E 's/Figure|Fig\./Fig/' | sort -u) \
         <(pdftotext "$S" - | grep -oE '(Fig(ure)?\.?|Table) S[0-9]+' | sed -E 's/Figure|Fig\./Fig/' | sort -u)
```

Lines printed are items the paper cites that the supplement does not define.

## Revision round

New analyses requested on 2 March often arrive as supplement pages. Say in the response letter where each one is, and keep the article's account consistent with them.

## Format and size

The pages read on 2026-12-07 ask for a separate document file and state no size limit or permitted types for Proceedings supplements. A single PDF is the safe choice; confirm in EasyChair.

## Output

```text
[Supplement] needed yes/no · reason
[Items] S1..Sn, each cited yes/no
[Proofread] by <name>
[Essential content in paper] yes/no
```

## Reverify each cycle

- The advice against supplements, hosting rule, upload form.
