---
name: ccc-submission
description: Use when auditing a CCC submission: authors on the front page, ten pages, 11 point, proofs, AI statement, certification, three-paper cap, video plan, chair mail. Does not edit.
---

# CCC submission

Use this two days before Friday 5 February 2027, 23:59 AoE.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

There is no limit on the total length. The merits must be presented in the first 10 pages, at 11 points or larger.

## Sweep

```bash
F=paper.pdf; AUTHORS='First Author|Second Author'     # family names as printed, separated by |
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
test "$AUTHORS" != 'First Author|Second Author' || { echo "STOP: fill in AUTHORS"; exit 1; }
P1=$(pdftotext -l 1 "$F" -); IFS='|'; for a in $AUTHORS; do echo "$P1" | grep -qF "$a" || echo "AUTHOR NOT ON PAGE 1: $a (submissions are not anonymous)"; done; unset IFS
echo "$P1" | grep -qiE '^abstract\.?$|^abstract[. ]' || echo "LOOK: abstract not found on the title page"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n, size $(pdfinfo "$F" | sed -n 's/^Page size: *//p')"
all=$(pdftotext "$F" - | tr '\n' ' ')
echo "$all" | grep -qiE 'AI (usage )?statement|statement on (the )?(use of )?AI|use of AI tools|AI tools? (was|were) used|no AI tools' || echo "AI STATEMENT NOT FOUND: required in every paper"
a=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE 'AI (usage )?statement|use of AI' && { a=$p; break; }; done; echo "AI statement first seen on page ${a:-none}"
for k in 'prior work|previous work|related work' 'technique|overview|key idea|main idea' 'open (problem|question)'; do f=""; for p in $(seq 1 10); do [ $p -le $n ] && pdftotext -f $p -l $p "$F" - | grep -qiE "$k" && { f=$p; break; }; done; [ -n "$f" ] && echo "found '$k' on page $f" || echo "LOOK: '$k' not in the first 10 pages"; done
pdftotext "$F" - | grep -nE 'TODO|XXX|\?\?' && echo "LOOK: placeholders or broken references"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

Font size and margins: look. In LaTeX the class option `11pt` and `geometry` with `margin=1in`.

## By all authors, in writing

"I completely understand, and have verified, all the details, can answer questions about it, and accept responsibility." Collect it by mail. Everyone is a human, and there is at least one. Not more than three submissions each.

## Form

- Title, authors, abstract as in the file.
- Student paper check-box if **all** authors are full-time students on the day of the deadline (EATCS Luca Trevisan award).
- Not published, not scheduled to be before 31 July 2027, not at another conference with proceedings.
- Conflicts which are not obvious: mail to the chair with names, affiliations, and a brief justification. Kept in confidence.
- Remarks to the chair: concurrent work, earlier versions, earlier reviews.
- Agreement to be posted publicly.
- A committee member may be coauthor of at most one.

## Within seven days

Video. Put the upload into the calendar on Monday, not on the last evening.

## Output

```text
[CCC submission] ready / blocked by <items>
[Page 1] title, authors, abstract · [Format] 11 pt, 1 in, single column
[Ten pages] importance p<n>, prior work p<n>, ideas p<n>, open p<n>
[Proofs] all central claims · [AI statement] p<n>
[Certified by] <n of n authors>, papers each <n>/3
[Student award] <y/n> · [Chair mail] <sent / none>
[Video] upload by <date>
```

## Reverify each cycle

- The server's questions and every rule marked as new.
