---
name: hotos-camera-ready
description: Use after HotOS acceptance to revise in three weeks for readers who will discuss it: names and real project name restored, length, ORCID, open access. Does not add results.
---

# HotOS camera-ready

Use this from 9 April to 3 May 2027.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## Readers

The revised version goes online to registered attendees **before** the workshop. It is read on the way by thirty or eighty people who will speak to you. Write for them: what do you want to be argued about?

Consider a box on page 1 or at the end: "Questions we would like to discuss", three lines. Nothing forbids it.

## Restore

- Authors, affiliations, thanks: to those who argued with you, also opponents by name if they agree.
- The real name of the project in text, figures, bibliography.
- First person for earlier work. Links: starter repository, reports.
- For experience papers: the organization if it permits.

## Changes

Objections as planned: one answered, one conceded, one open. Clarifications. New evidence only if a factual claim was wrong, then corrected with a note.

## Format

The call gives five pages for submissions and no number for final versions. Expect the same until the mail says otherwise, and remember that author blocks and the rights block take space. Remove `anonymous` and `nonacm`, and insert what ACM sends.

```bash
F=final.pdf; R='ReviewName'     # the name used in review
for t in pdftotext pdfinfo; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
pdftotext "$F" - | grep -nEi "$R|anonymous|under review|TODO|XXX" && echo "LOOK" || echo "no review name or placeholder"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n, references start on ${r:-NOT FOUND}"; [ -n "$r" ] && [ "$r" -gt 6 ] && echo "LOOK: more than five pages before the references"
pdftotext "$F" - | grep -nEi 'question' | tail -3
grep -RnEi "$R" --include='*.svg' --include='*.py' --include='*.csv' . | head -3
```

## ACM

Published through ACM, open access. No charge if the institution is in ACM Open. Otherwise in 2027 $500 for ACM or SIG members and $750 for others. Waivers are rare. ORCID for all authors. After the workshop papers are also on the site, with slides, and in some cases with a summary of the discussion. You may be asked to correct your part of it.

## Travel

Two invitations per paper. Names to the organizers as they ask. Registration and hotel dates were "To Be Announced". Burghausen lies at the Austrian border and is reached by train or bus from Munich: book early.

## Output

```text
[HotOS final] due 3 May · pages <n>
[Objections] answered <x>, conceded <x>, open <x>
[Box of questions] <three>
[Restored] names, project, links, thanks
[Rights, ORCID, fee] ACM Open / $500 / $750 / waiver
[Invitations] <two names>, registered, travel booked
```

## Reverify each cycle

- Final page limit, fees, registration dates.
