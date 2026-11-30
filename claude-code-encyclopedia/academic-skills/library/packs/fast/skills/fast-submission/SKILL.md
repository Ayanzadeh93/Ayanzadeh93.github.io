---
name: fast-submission
description: Use when auditing a FAST PDF and form. Checks letter size, 10-point text, 12 or 6 pages, prefixes with checkboxes, double-blind rules, and two-year conflicts. Does not judge the idea.
---

# FAST submission

Run this before either deadline. There is no abstract deadline to warn you.

Call: https://www.usenix.org/conference/fast27/call-for-papers · Templates: https://www.usenix.org/conferences/author-resources/paper-templates · Policy: https://www.usenix.org/conferences/author-resources/submissions-policy

## What is refused unread

Over length, wrong page or type, references in smaller type, illegible figure text, identity visible, prior identifying supplement, NDA. The limits are strict and there is no time for reformatting.

## Sweep

```bash
F=paper.pdf; L=12      # 6 for a short paper
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size)'; pdfinfo "$F" | grep 'Page size' | grep -q '612 x 792' || echo "NOT US LETTER"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "references start on page ${r:-NOT FOUND}, limit $L"
[ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER THE LIMIT"
echo "title block:"; pdftotext -l 1 "$F" - | head -4
pdftotext -l 1 "$F" - | head -4 | grep -nE 'Short Paper:|Deployed System:' || echo "no prefix: correct only for a long, not deployed paper"
[ "$L" = 6 ] && { pdftotext -l 1 "$F" - | head -4 | grep -q 'Short Paper:' || echo "SHORT LIMIT BUT NO 'Short Paper:' PREFIX"; }
pdftotext "$F" - | grep -nEi 'removed for (blind|anonym)|omitted for (blind|review)' && echo "THE CALL FORBIDS THIS WORDING"
pdftotext "$F" - | grep -nEi 'acknowledg|our (previous|prior|earlier)|we (previously|earlier) |github\.com|funded|\bgrants?\b' || echo "no identity phrase"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'small|footnotesize|scriptsize|bibfont|vspace\*?\{-|enlargethispage' --include='*.tex' --include='*.sty' . | grep -vE '^\S+:\s*%' | head -20
```

`\small` before the bibliography, or a bibliography style that shrinks type, is the commonest silent violation here.

In deployed-systems papers the company and product may be named. The people, and "we at", may not.

## Form

| Field | Check |
|---|---|
| Category boxes | Agree with the prefixes. Both, if both |
| Supplement | One PDF, anonymous. Workshop paper included if extended |
| Non-peer-reviewed versions | Links and authors, for the chairs only |
| Submitted elsewhere in 6 months | Summary within 500 words, anonymous |
| Conflicts | Institution in the past two years or upcoming; doctoral advisor, advisee, postdoc advisor for life; collaboration on project, paper, proposal, or editorship in two years; close family and friends always |

A completed internship is not an institutional conflict. The committee removes conflicts without basis and adds missing ones.

## Output

```text
[FAST submission] ready / blocked · category <x>, prefix and boxes agree
[Pages] body <n> of <12/6> · letter · 10/12 pt · references same size
[Identity] clean · forbidden wording none
[Supplement] <contents> · [Disclosures] <done>
[Conflicts] two years, all authors
[Stored copy] compared
```

## Reverify each cycle

- Type and page rules, prefixes, windows.
