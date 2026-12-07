---
name: aistats-submission
description: Use when auditing an AISTATS PDF and OpenReview entry: 8 main pages, AI Use Statement, anonymity, template untouched, frozen authors, nomination and quotas. Reports blockers. Does not modify the paper.
---

# AISTATS submission

## Status

The 2027 paper deadline was 6 October 2026 (abstract 29 September). Use the rules below to audit an archived submission, to prepare for a later cycle after re-reading its call, or as the base for the camera-ready check.

Call: https://virtual.aistats.org/Conferences/2027/CallForPapers
FAQ: https://virtual.aistats.org/Conferences/2027/SubmissionFAQ

## Length

Proceedings-track papers are up to 8 pages of main text at initial submission, using the conference style file. References, the AI Use Statement, the reproducibility checklist and appendices are excluded and unlimited. Main text past the limit means desk rejection, and so, generally, does a wrong or altered template, including undisclosed font changes.

## Where the extra sections go

The call places the AI Use Statement before the references and before the checklist; the FAQ says immediately before the references. Appended supplements follow the references, statement and checklist. Use the order in the current style file. The desk-rejection FAQ says a misplaced statement is not enough for rejection, while a missing one generally is.

## Sweep

```bash
F=paper.pdf; LIMIT=8
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || { echo "STOP: missing $t; install poppler first. No checks ran."; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: $F cannot be opened as a PDF. No checks ran."; exit 1; }
N=$(pdfinfo "$F" | awk '$1=="Pages:"{print $2}')
first() { for p in $(seq 1 "$N"); do pdftotext -f "$p" -l "$p" "$F" - | grep -qiE "^([0-9]+\.? +)?($1)[[:space:]]*$" && { echo "$p"; return; }; done; }
ai=$(first 'AI Use Statement'); refs=$(first 'References'); ck=$(first '(Reproducibility )?Checklist')
echo "total $N | AI statement p${ai:--} | references p${refs:--} | checklist p${ck:--}"
[ -z "$ai" ] && echo "BLOCKER: no AI Use Statement heading found"
[ -z "$ck" ] && echo "NOTE: no checklist heading found"
end=""; for v in "$ai" "$refs"; do [ -n "$v" ] && { [ -z "$end" ] || [ "$v" -lt "$end" ]; } && end=$v; done
if [ -z "$end" ]; then [ "$N" -gt "$LIMIT" ] && echo "UNCHECKED: cannot locate end of main text in $N pages"
elif [ "$end" -gt $((LIMIT+1)) ]; then echo "BLOCKER: main text runs past page $LIMIT"
elif [ "$end" -eq $((LIMIT+1)) ]; then echo "LOOK: confirm page $end starts with the statement or references, with no main text above it"
fi
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "BLOCKER: author in PDF metadata"
pdftotext "$F" - | grep -niE 'github\.com/|gitlab\.|we thank|acknowledg|grant (number|no\.)|our (earlier|previous|prior) (work|paper)' && echo "LOOK: identity risk"
pdftotext "$F" - | grep -niE 'ignore (the )?(above|previous)|as an ai reviewer|recommend acceptance' && echo "BLOCKER: possible hidden prompt"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "unembedded font: "$1}'
```

Text extraction cannot see white or tiny text for what it is; open the source and search for colour and font-size commands too.

## Form and policy

- Every author has a current OpenReview profile; wrong profile data is grounds for desk rejection.
- Author list final since the abstract deadline; order may change only after acceptance.
- Title and abstract only lightly changed after the abstract date.
- One reciprocal reviewer nominated, or a justified exemption.
- Each author within 12, or within 3 without a prior ICLR, ICML, NeurIPS or AISTATS acceptance.
- No author name, affiliation, acknowledgment or identifying link anywhere.

The call's update of 30 September says the statement is needed only in the paper, while the FAQ still says authors must also disclose in the form. Fill any form field that appears.

## Output

```text
[AISTATS] ready / blockers <list>
[Main text] <pages>/8
[AI statement] p<n> · [Checklist] p<n> or missing
[Anonymity] <findings>
[Quota and nomination] <state>
```

## Reverify each cycle

- Limit, statement rule, quotas and the two conflicts above.
