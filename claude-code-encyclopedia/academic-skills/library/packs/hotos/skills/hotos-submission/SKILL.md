---
name: hotos-submission
description: Use when auditing a HotOS PDF: five pages, 10 point, page numbers, anonymous page 1, project name different from public ones, hard deadline. Does not edit.
---

# HotOS submission

Use this on Saturday 30 January 2027.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

The paper must be no longer than 5 pages, including figures and tables, plus references. The submission form is linked from the call.

## Sweep

```bash
F=paper.pdf; PUBLIC=''      # public names of the project, as a pattern: 'Foo|foo-os'; empty only if there are none
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
pdfinfo "$F" | grep -qE '^Page size: +612 x 792' || echo "NOT US LETTER"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n, references start on ${r:-NOT FOUND}, limit 5"
[ -n "$r" ] && [ "$r" -gt 6 ] && echo "OVER FIVE PAGES"
[ "$r" = 6 ] && echo "LOOK: page 6 may hold only references"
[ -z "$r" ] && [ "$n" -gt 5 ] && echo "OVER FIVE PAGES, and no reference heading"
pdftotext -l 1 "$F" - | grep -qiE '^abstract$' || echo "LOOK: abstract not found on page 1"
pdftotext -l 1 "$F" - | grep -nE '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' | grep -v 'permissions@acm' && echo "LOOK: address on page 1"
m=0; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE "^$p\$" || m=$((m+1)); done; [ "$m" -gt 0 ] && echo "LOOK: page number not found on $m of $n pages"
[ -n "$PUBLIC" ] && pdftotext "$F" - | grep -nEi "$PUBLIC" && echo "PUBLIC NAME PRESENT"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|system)|at our (company|university|lab)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|arxiv\.org/abs' && echo "LOOK: links"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

Type on leading, margins, gutter: with a ruler on paper or the measuring tool of the viewer.

## Read

- Print in black and white. Are all figures legible without magnification?
- Could a colleague guess the authors from the example, the trace, the city, the joke? Change it if it does not weaken the paper.
- Is the received view fair?
- Does page 5 end on questions?

## Form and policy

- Title and abstract equal those of the file.
- ORCID for all, in time.
- Not published before, not under review elsewhere. Reports and talks are fine with another project name.
- ACM policies, authorship and AI provisions, human participants.
- Conflicts as the form asks: the call has no definition.
- One author able to come to Burghausen on 24 to 26 May.

## Panel proposal

Same deadline, no published format. Offer one page: question, positions, names who agreed, what the audience will be asked. Ask the chairs if it should be anonymous.

## Output

```text
[HotOS submission] ready / blocked by <items>
[Pages] <n>/5 + references · letter, 10/12, 0.75, 0.33, numbered
[Page 1] title, abstract, no authors
[Name] review <x>, public <private> absent in text and images
[Printed b/w] ok · [Guessable] <by whom, why>
[Policies] originality, AI, participants · [ORCID] all
[Stored file] opened on <date>
```

## Reverify each cycle

- Format, the form's link, conflicts, panel format.
