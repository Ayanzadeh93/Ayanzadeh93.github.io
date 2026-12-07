---
name: icme-camera-ready
description: Use after ICME acceptance: deanonymize, apply promised edits, keep six pages, pass IEEE requirements, register and meet 10 May 2027. Does not change findings.
---

# ICME camera-ready

Camera-ready files and author registration are both due 10 May 2027. Missing registration can withdraw the paper from the program and proceedings.

Dates: https://2027.ieeeicme.org/about/important-dates

## Order of work

1. Register. The presenting author needs an eligible non-student rate.
2. Restore names, affiliations, acknowledgments and funding.
3. Make each edit promised in the rebuttal and keep a list.
4. Replace anonymous links with permanent ones.
5. Fit 6 pages again. Names and funding take space, so cut text, not margins.
6. Follow the final instructions sent with acceptance for the IEEE copyright form and PDF check. They were not on the pages read.

## Do not

Add a result that no reviewer saw as a headline claim, change the author list without the chairs' consent, or edit the title far from the reviewed one.

## Consistency

Numbers in abstract, tables and conclusion must match. Re-run the table scripts against saved predictions.

## Presentation duty

At least one author presents in person, except an emergency approved by the technical program co-chairs. Otherwise the paper may be excluded from IEEE Xplore. Start visa work early: an invitation letter comes from registration.

## Space recovery after deanonymization

In order: tighten the acknowledgment sentence, merge short paragraphs, remove "as shown in" phrases, scale a figure that stays legible, and move a secondary table to the project page with a pointer. Do not alter margins, font size or column spacing.

## Last build checks

Run the submission sweep again, now expecting names. Confirm embedded fonts, letter size, six pages, and that no reviewer-only link or "Anonymous ICME Submission" text remains.

```bash
command -v pdftotext >/dev/null || { echo "STOP: install poppler"; exit 1; }
pdftotext camera.pdf - | grep -niE 'anonymous|XXXX|TODO' && echo "FIX leftovers" || echo "no leftovers found"
```

## Output

```text
[Registration] done <date> / blocked
[Edits] <done>/<promised>
[Pages] <n>/6
[IEEE forms] done/pending
[Presenter] <name>, visa <state>
```

## Reverify each cycle

- Registration category, deadlines, final PDF instructions.
