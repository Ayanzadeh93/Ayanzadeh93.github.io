---
name: cikm-submission
description: Use when auditing a CIKM full paper and EasyChair entry. Checks ten pages, two of references, the disclosure section, anonymity, preprint statement, and the reviewer nomination. Does not edit text.
---

# CIKM submission

Run this before upload and again on the stored file.

Call, 2026: https://cikm2026.diag.uniroma1.it/full-research-papers/ · Policies: https://cikm2026.diag.uniroma1.it/policies-and-information/ · Site: https://easychair.org/my/conference?conf=cikm26

## Desk rejection, as stated

| Cause | Source |
|---|---|
| No author nominated as reviewer | Call |
| Overlength | Call: rejected without review |
| Title or abstract not distinct from a non-anonymous preprint | Policies |
| Non-anonymous preprint not disclosed (could be) | Policies |
| Breach of policies (may be) | Policies |

## Sweep

```bash
F=paper.pdf; L=10     # short track: L=4 and ignore the reference cap
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); g=""; r=""
for p in $(seq 1 "$n"); do t=$(pdftotext -f $p -l $p "$F" -)
  [ -z "$g" ] && echo "$t" | grep -qiE '^([0-9]+ +)?GenAI Usage Disclosure$' && g=$p
  [ -z "$r" ] && echo "$t" | grep -qE '^(REFERENCES|References)$' && r=$p; done
echo "disclosure page ${g:-MISSING}, references page ${r:-MISSING}, total $n, limit $L + 2"
[ -z "$g" ] && echo "GENAI USAGE DISCLOSURE IS MISSING (required even if none was used)"
[ -n "$g" ] && [ -n "$r" ] && [ "$g" -gt "$r" ] && echo "DISCLOSURE MUST COME BEFORE REFERENCES"
[ -n "$g" ] && [ "$g" -gt $((L+1)) ] && echo "BODY IS OVER THE LIMIT"
[ -n "$r" ] && [ $((n-r+1)) -gt 3 ] && echo "REFERENCES MAY EXCEED 2 PAGES"
# Lines that already occur before the references are running heads, not appendix headings.
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$r" ] && pdftotext -f "$r" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a heading after the references. An appendix belongs inside the $L pages"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'acknowledg|our (company|platform|previous|prior|earlier)|supported by|\bgrants?\b|github\.com|huggingface\.co' || echo "no identity phrase"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass|enlargethispage|vspace\*?\{-|bibliographystyle' --include='*.tex' . || true
```

A disclosure page equal to the limit plus one is right when the body fills the tenth page exactly. Look at that page.

The short track gives a class line: `\documentclass[sigconf,natbib=true,anonymous=true]{acmart}`. The full call names the two-column ACM template.

## Form

1. Nominated reviewer is an author, has an EasyChair account, and agreed.
2. Authors as at the abstract deadline.
3. Preprint box answered truthfully, including plans before notification.
4. Title and abstract differ from the preprint's. Read them aloud, one after the other.
5. "CIKM 2026 Full Research Track" or its equivalent chosen.
6. Not in another track or venue.
7. Alternative text on figures is strongly encouraged: add it now.

## Output

```text
[CIKM submission] ready / blocked · track <x>
[Body] <n> of <10/4> · references <n> of 2 · disclosure before references: yes
[Identity] clean · metadata clean
[Reviewer nominated] <author>, agreed
[Preprint] none / disclosed, title and abstract distinct
[Authors] equal to abstract record
[Stored copy] compared
```

## Reverify each cycle

- The nomination rule, limits, the disclosure, and the preprint text.
