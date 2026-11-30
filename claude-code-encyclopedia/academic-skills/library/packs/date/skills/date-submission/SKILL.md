---
name: date-submission
description: Use when auditing a DATE PDF and Softconf entry. Checks 6 plus 1 pages, 10 pt, no page numbers or copyright, blindness, prefixes, topics, frozen authors, and no preprint. Does not edit.
---

# DATE submission

Run this before the manuscript deadline. Non-compliant submissions are rejected without review.

Call: https://www.date-conference.com/call-for-papers · Site in 2027: https://softconf.com/date27/conference/

## Sweep

```bash
F=paper.pdf; FORM=research      # research | lbr | mpp
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $FORM in research|mpp) L=6;; lbr) L=2;; *) echo "STOP: unknown form $FORM"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References|R *EFERENCES)$' && { r=$p; break; }; done
echo "pages $n of $L + 1, references start on page ${r:-NOT FOUND}"
[ "$n" -gt $((L+1)) ] && echo "OVER THE LIMIT"
[ "$n" -eq $((L+1)) ] && [ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "THE LAST PAGE IS ONLY FOR REFERENCES"
pdfinfo "$F" | grep 'Page size' | grep -qE '595(\.[0-9]+)? x 84[12]|612 x 792' && echo "A4 or letter" || echo "PAGE SIZE IS NEITHER A4 NOR LETTER"
for p in 1 "$n"; do pdftotext -f $p -l $p "$F" - | grep -vE '^ *$' | tail -2 | grep -nE '^ *[0-9]{1,2} *$' && echo "LOOK: page number on page $p?"; done
pdftotext "$F" - | grep -nEi '©|copyright|978-[0-9]|\$[0-9]+\.00' && echo "REMOVE COPYRIGHT NOTICE"
pdffonts "$F" | awk 'NR>2 && /Type 3/{print "TYPE 3 FONT: "$1}'
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
t=$(pdftotext -l 1 "$F" - | head -3)
case $FORM in lbr) echo "$t" | grep -q 'Late Breaking Results: ' || echo "TITLE MUST BEGIN 'Late Breaking Results: '";; mpp) echo "$t" | grep -q 'Multi-Partner Project: ' || echo "TITLE MUST BEGIN 'Multi-Partner Project: '";; esac
if [ $FORM != mpp ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
  pdftotext "$F" - | grep -nEi 'acknowledg|funded|\bgrants?\b|horizon (2020|europe)|project +(no|number)|our (previous|prior|earlier)|github\.com|arxiv\.org' || echo "no identity phrase"
fi
grep -RnE 'baselinestretch|linespread|enlargethispage|vspace\*?\{-|\\(small|footnotesize|scriptsize)\b|thispagestyle\{plain\}' --include='*.tex' . | head
```

IEEE templates print "R EFERENCES" with a small-capital gap in some extractors, so the pattern allows it. An `arxiv.org` hit that is this paper breaks the preprint rule. Other people's are fine.

`\small` in captions or tables of the official template is normal. In body text it is not.

## Form

- Authors complete, order final: nothing can change later.
- Primary and secondary topic, chosen by committee members you would want.
- Title and abstract equal to the PDF.
- Not under review anywhere.
- Nobody has posted, and nobody will post, a preprint until notification. Ask each author, students included.
- Manuscript uploaded: an abstract alone is withdrawn automatically.

## Eyes

Logos of projects in figures. Kit and customer names. Board photographs with stickers. Tool screenshots with user names. "Within the … project".

## Output

```text
[DATE submission] ready / blocked · form <x>, track <x>, topics <p, s>
[Pages] <n> of <L + 1>, last only references
[Geometry] size, 10 pt, no numbers, no copyright, no stretch, no Type 3
[Blind] clean / not required (MPP) · [Prefix] <ok>
[Authors + order] final, consent · [Preprint] none, confirmed by all
[Stored file] compared
```

## Reverify each cycle

- Limits, page size, prefixes, and the preprint rule.
