---
name: saner-camera-ready
description: Use when finishing an accepted SANER 2027 paper by 8 January 2027: frozen authors, title rules, author registration, de-anonymising, preprint update. Does not process payments.
---

# SANER camera-ready

## Two things due the same day

Camera-ready and author registration are both 8 January 2027. The registration page says each accepted paper needs one full author registration by then to be included in the proceedings, that one author registration covers exactly one paper, and that each further paper needs another at the full author rate. Student registration does not qualify. The author rates listed are USD 1,250 for IEEE members and USD 1,500 for non-members, with other categories on the page. Verify before paying: https://conf.researchr.org/attending/saner-2027/registration+

## Frozen items

- The author list cannot change under any circumstances and must match the submission.
- The title changes only if reviewers recommended it for clarity or accuracy and the program co-chairs approve.

Check the submitted entry in EasyChair and copy names and order from it.

## Restore identity

Add affiliations, acknowledgments, grants, real project and tool names, real company names where permitted, and the self-citation you anonymised. Check that restored names have not left sentences like "which we have renamed".

## Data Availability

Replace anonymous links with permanent ones. If you promised a link at camera-ready, it must be there and working.

## Preprints

Before publication you keep your own manuscript. After IEEE publishes, SANER's guidelines ask you to update any public non-anonymised version either with the full IEEE citation and DOI or with the accepted author version plus DOI, and not to post the IEEE-formatted file.

## Instructions and copyright

The pages read do not reproduce the publisher's production steps for research papers; follow the IEEE message you receive, including any PDF check and copyright form.

## Quick check

```bash
F=camera.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t not installed"; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: $F unreadable"; exit 1; }
pdftotext "$F" - | grep -niE 'anonymi[sz]ed for|omitted (per|for) double|anonymous authors|renamed for' && echo "blind-review remnants"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "unembedded " $1}'
pdfinfo "$F" | grep '^Pages'
```

## Travel

SANER 2027 expects at least one author in person. Remote presentation is allowed for listed circumstances such as visa refusal, medical or caregiving reasons or institutional travel bans, on request; fees still apply. Start visa work now if you need it.

## Output

```text
[Due 8 Jan 2027] PDF <>, registration <>
[Authors] identical to submission: yes
[Title] unchanged / change approved by chairs
[Restored] names, funding, links
[Travel] in person / remote request filed
```

## Reverify each cycle

- Dates, fees, publisher steps, title and author rules.
