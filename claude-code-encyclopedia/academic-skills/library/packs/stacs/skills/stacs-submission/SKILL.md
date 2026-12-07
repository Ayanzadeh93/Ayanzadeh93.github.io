---
name: stacs-submission
description: Use when auditing the final STACS PDF and EasyChair entry: 15-page body in LIPIcs, bare title page, appendix placement, lightweight double-blind, conflicts and AI disclosure. Runs checks and lists fixes. Does not edit your proofs.
---

# STACS submission

## The rule in one paragraph

Regular submissions to STACS are at most 15 pages in LIPIcs style, excluding the title page, the references section and a possible appendix. The title page holds title and abstract with no author information. The first section starts on the next page. An appendix, if present, starts on the next page after the bibliography. The LIPIcs style is mandatory with no changes to font size or page geometry. Late papers are not considered, and badly formatted ones risk rejection unread.

These are the 2027 rules, whose deadline was 11 October 2026 at 23:59 AoE. For a later edition open its call first.

Call: https://events.gwdg.de/event/1460/page/476-submissions · Upload: EasyChair (stacs2027 for 2027)

## Sweep

Run from the paper folder. Set `A` to the strings that identify you.

```bash
F=paper.pdf; A='Surname1|Surname2|University of X'
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; x=""
for p in $(seq 1 "$n"); do t=$(pdftotext -layout -f "$p" -l "$p" "$F" -)
  [ -z "$r" ] && echo "$t" | grep -qE '^ *([0-9]+ +)?References *$' && r=$p
  [ -n "$r" ] && [ -z "$x" ] && echo "$t" | grep -qE '^ *([0-9]+ +)?(Appendix|APPENDIX)|^ *([0-9]+ +)?A +[A-Z][a-z]' && x=$p
done
[ -z "$r" ] && { echo "STOP: no References heading found; count pages by hand."; exit 1; }
last=$r; pdftotext -layout -f "$r" -l "$r" "$F" - | grep -vE '^ *[0-9]*( +[0-9]+)? *$' | head -3 | grep -qE 'References' && last=$((r-1))
body=$((last-1))
echo "pages $n; references start p$r; appendix ${x:-none found}; body about $body"
[ "$body" -gt 15 ] && echo "OVER: body exceeds 15 pages"
[ -n "$x" ] && [ "$x" = "$r" ] && echo "FIX: appendix must start on a new page after the bibliography"
pdftotext -layout -f 1 -l 1 "$F" - | grep -qE '^ *([0-9]+ +)?1 +Introduction' && echo "FIX: first section must start on page 2"
pdftotext "$F" - | grep -niE "$A" && echo "LOOK: identifying string"
pdftotext "$F" - | grep -niE 'our (previous|earlier|prior) (work|paper)|funded by|supported by|grant (no|number|agreement)' && echo "LOOK: identity phrase"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "LOOK: PDF author metadata"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

The page figure is an estimate from text positions. When the reference heading is mid-page the script counts that page as body, which is the safe reading. Open the PDF and confirm.

## What the script cannot see

- Whether lipics-v2021 is unmodified. Search your preamble for `geometry`, `\vspace{-`, `\small` around body text, `\linespread`, `titlesec`.
- Whether author macros are anonymised: use the class option `anonymous`, and leave funding and acknowledgement fields empty.
- Names inside figures and screenshots.

## Form checklist

- Track A or B chosen with care; the PCs may reassign.
- Conflicts with PC members declared. The 2027 list: family or close friend; PhD advisor or advisee without time limit; postdoc or undergraduate mentoring within five years; same affiliation; an alleged harassment incident; a favour owed either way, such as a recent reference letter; frequent or recent collaborator within three years who cannot be objective.
- Not under review at a conference with proceedings or at a journal.
- AI tools used for research disclosed and discussed in the paper, with specific uses.
- If you are a PC chair of this edition you may not submit; other PC members may.

## Anonymity limits

The process is lightweight: PC members of the track see author names, external sub-reviewers do not. Keep the PDF anonymous anyway, keep important references intact, and feel free to have a named arXiv version online.

## Output

```text
[STACS submission] ready / blocked by <items>
[Track] A/B [Body] <n>/15 [References] p<n> [Appendix] p<n> or none
[Title page] title and abstract only: yes/no
[Anonymity] text, metadata, figures: clean or <hits>
[Conflicts] entered: yes/no
[AI disclosure] section <n> / not applicable
[Stored file] downloaded and opened: yes/no
```

## Reverify each cycle

- Page limit, title page and appendix rules, style version.
- Conflict categories, AI wording, submission site.
