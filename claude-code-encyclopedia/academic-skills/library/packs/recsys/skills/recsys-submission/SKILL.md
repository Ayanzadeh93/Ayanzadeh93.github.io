---
name: recsys-submission
description: Use when auditing a RecSys paper and EasyChair form. Checks content pages, anonymity with named companies, author lock, 3-year conflicts, preprint disclosure, and ethics statement. Does not polish text.
---

# RecSys submission

Run this on the uploaded PDF. The policy lists concrete desk rejection examples. This file follows that list.

Length, RecSys 2026: 8 content pages for a long paper and 4 pages for a short or past, present, and future paper. Figures, tables, appendices, and acknowledgements count. References do not.

Call and policies, 2026: https://recsys.acm.org/recsys26/call/

## The list, turned into checks

| Ground | Check |
|---|---|
| Undeclared conflicts | Every author against PC and SPC: close personal ties, collaboration in the past 3 years, advisor or advisee ever, same institution in the past 3 years |
| Content after the maximum length | Only references after page 8 (or 4) |
| Wrong template, format changes | Clean `\documentclass[sigconf,anonymous]{acmart}` |
| Authors or affiliation stated or easily found | Sweep below |
| Links that reveal, even implicitly | Open all links logged out |
| Authors or affiliations changed after the abstract | Compare with the abstract record |
| Double submission | Includes other RecSys tracks |
| Out of scope, incomplete, unsupported | `recsys-topic-selection` |
| Ethics | Statement on review for human subjects |

## Sweep

```bash
F=paper.pdf; L=8      # 4 for short and for past, present, and future
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
if [ -z "$r" ]; then echo "NO REFERENCES HEADING"; else
  echo "references start on page $r, limit $L"
  [ "$r" -gt $((L+1)) ] && echo "CONTENT PAST THE LIMIT"
  # Lines that already occur before the references are running heads, not appendix headings.
  pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
  pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix|ACKNOWLEDG|Acknowledg)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a heading after the references. Content past the limit is not allowed"
fi
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'our (company|platform|app|service|users|previous|prior|earlier)|funded by|\bgrants?\b|thank' || echo "no identity wording"
pdftotext "$F" - | grep -oE 'https?://[^ )]+' | sort -u
pdftotext "$F" - | grep -nEi 'institutional review|IRB|ethics (board|committee|approval|review)|informed consent' || echo "no ethics statement: correct only without human subjects"
grep -RnE 'documentclass' --include='*.tex' . | grep -v 'sigconf,anonymous' || true
```

"Our users" in a paper on a named company's data implies employment. Change it to "the platform's users".

References on a page that also holds text: check that text ends within the limit.

## Form

- All authors in order, with affiliations, by the abstract deadline.
- Conflicts declared before the full paper.
- Preprint: non-anonymous overlapping work posted before the deadline is disclosed, and title and abstract differ from it. None posted in review.
- The right track. "RecSys 2026 Main Track" was the 2026 name.
- The SIGCHI submitter agreement is implied: copyright, approvals, and presence.

## AI

Generated material disclosed under "Acknowledgments", with extent and nature. Editing help need not be.

## Output

```text
[RecSys submission] ready / blocked · track <x>
[Content ends] page <n> of <8/4>, nothing but references after
[Identity] wording <ok>, metadata <ok>, links <n opened>
[Abstract record] authors, order, affiliations equal: yes/no
[Conflicts] <n authors checked>, 3 years
[Preprint] none / anonymous / disclosed and distinct
[Ethics] statement / no human subjects
[AI] disclosed / editing only
```

## Reverify each cycle

- The desk rejection list, the class line, and the conflict window.
