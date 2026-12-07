---
name: icsme-submission
description: Use when auditing the final ICSME PDF and EasyChair entry: 10 pages plus 2 reference pages, IEEEtran conference, double-anonymous, title unlike any preprint. Does not edit.
---

# ICSME submission

Run this on the Wednesday before the Friday 26 February 2027 deadline, then again on the uploaded file. Dates are 23:59 AoE. The abstract is due 19 February.

Call: https://conf.researchr.org/track/icsme-2027/icsme-2027-papers

## Rules that lead to desk rejection

The call says papers that do not follow the submission guidelines are desk-rejected without going to the committee.

- Research papers are up to 10 pages including figures and appendices, plus up to 2 pages that contain only references.
- Full papers only.
- IEEE two-column conference format; LaTeX users use `\documentclass[conference]{IEEEtran}`, Word users the US Letter template.
- PDF, submitted through EasyChair.
- Double-anonymous: no author names or affiliations; own work in third person.
- Title different from preprints of the work; submission title not used publicly during review.
- Not published, not under review elsewhere, and not in another ICSME 2027 track.
- IEEE plagiarism policy applies.

## Sweep

Set TYPE to research, tool, nier or poster. The script stops rather than reporting success when it cannot look.

```bash
F=paper.pdf; TYPE=research   # research | nier | tool | poster
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $TYPE in research) BODY=10; ALL=12;; nier) BODY=5; ALL=6;; tool) BODY=5; ALL=5;; poster) BODY=4; ALL=4;; *) echo "STOP: unknown type $TYPE"; exit 1;; esac
n=$(pdfinfo "$F" 2>/dev/null | awk '/^Pages/{print $2}'); [ -n "$n" ] || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
[ -n "$(pdftotext -l 1 "$F" - 2>/dev/null | tr -d '[:space:]')" ] || { echo "STOP: no text on page 1 of $F. Nothing was checked."; exit 1; }
r=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^ *([IVX]+\. *)?(R ?EFERENCES|References) *$' && { r=$p; break; }; done
echo "pages $n (max $ALL), references start on page ${r:-NOT FOUND}"
[ "$n" -gt "$ALL" ] && echo "OVER: more than $ALL pages"
[ -z "$r" ] && echo "LOOK: no References heading found; check the limit by eye"
[ -n "$r" ] && [ "$ALL" -gt "$BODY" ] && [ "$r" -gt $((BODY+1)) ] && echo "OVER: body runs past page $BODY"
[ -n "$r" ] && [ "$ALL" -gt "$BODY" ] && [ "$r" = $((BODY+1)) ] && echo "LOOK: page $r must open with the References heading"
[ -n "$r" ] && pdftotext -f "$r" "$F" - | grep -nE '^(APPENDIX|Appendix|A ?PPENDIX)' && echo "LOOK: appendix after references; it counts toward $BODY"
pdfinfo "$F" | grep -E '^Page size' | grep -q '612 x 792' || echo "LOOK: page is not US Letter"
[ "$TYPE" = poster ] && { pdftotext -l 1 "$F" - | grep -qE '^Poster:' || echo "TITLE must begin with Poster:"; }
if [ "$TYPE" != tool ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonym && echo "AUTHOR IN METADATA"
  pdftotext "$F" - | grep -nEi 'our (previous|prior|earlier) (work|paper|study|tool)|we previously|funded by|grant (no|number)' && echo "LOOK: identity phrases above"
  pdftotext "$F" - | grep -nE '(github|gitlab)\.(com|io)/' && echo "LOOK: repository links can name you"
fi
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

A clean run is not a pass. The script cannot read figures, see a logo in a screenshot, or tell whether page 11 starts with a heading.

## Title and preprint check

| Situation | Action |
|---|---|
| No preprint | Keep the title off public pages until the decision |
| Preprint already online | Submit under a clearly different title |
| Public repository named after the paper | Rename or use an anonymous copy |
| Talk announced under the same title | Change the submission title |

## AI disclosure

The research call points to IEEE's rule on AI-generated content: such text, figures, tables, images or code must be disclosed, naming the system, the sections concerned and how far it was involved. The research call does not say where in the paper this goes; the poster call says acknowledgments. In an anonymous submission, write the disclosure without names or institution and keep it within the 10 pages.

## Anonymity traps specific to this field

- Mined projects include your own team's: describe them like the others.
- A screenshot of an IDE shows your user name or branch.
- A pull request you sent to a project links to your account: cite it by number in your own scheme.
- The industrial partner is named in a log excerpt.

## Form fields to prepare

Abstract (by 19 February), title, author list, conflicts, and any topic choices the form asks for. The series FAQ applies the ACM SIGSOFT conflict criteria: advisor links forever; same institution, co-authorship or financial ties within three years; competitors, family and close friends. Check the 2027 form for its own wording.

## Other tracks, quickly

| Track | Limit | Special |
|---|---|---|
| NIER | 5 pages plus 1 of references | declare Emerging Results or Visions |
| Tool and data showcase | 5 pages including references | names shown; tool abstracts end with a 3 to 5 minute screencast URL; data papers must give a repository URL |
| Posters | 4 pages including references | title starts with "Poster:" |
| Benchmark and dataset | 4, or 6 to 8, including references | its page names OpenReview, not EasyChair |

## Output

```text
[ICSME submission] ready / blocked: <items>
[Pages] total <n>, references start p<n>
[Anonymity] metadata, text, links, figures: clean / <hits>
[Title] differs from preprint: yes / none exists
[Availability] option <>, link <>
[AI use] disclosed / none to disclose
[Uploaded file] downloaded and reread: yes / no
```

## Reverify each cycle

- Limits per track, submission link, AI wording, anonymity bullets.
