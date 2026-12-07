---
name: gecco-camera-ready
description: Use after GECCO acceptance: restore authors, AI acknowledgments, ACM rights and open access charges, code link, registration by 10 May 2027. Does not change results.
---

# GECCO camera-ready

Camera-ready is due 9 April 2027 and at least one author must register by 10 May 2027. Each accepted paper needs a registered author.

## Checklist

- Remove `anonymous` and `review` options and use the rights block ACM sends.
- Authors, affiliations, ORCIDs.
- Acknowledgments with funding, and the AI writing tools with how they were used.
- AI use affecting the research described in the methods.
- Permanent code and data links.
- Every reference still correct.
- Within the page limit of your accepted category.

## Open access

From 2027 ACM publications are open access. If your institution is not in ACM Open, an article processing charge applies unless waived. The call states a 2027 subsidised rate of 500 US dollars for ACM or SIG members and 750 for non-members. Check the participation list before accepting the quote, and budget now.

## Where it appears

Full papers are in the main proceedings. Poster-only papers are in the companion proceedings. Cite your paper accordingly.

## Presenting

At least one author attends and presents in person.

## Space

Names, affiliations, CCS concepts, keywords and the rights block take part of the first page. Build the deanonymized version a week early to see the overflow, then cut words or resize a figure. Do not change spacing commands.

## ACM metadata

Generate CCS concepts with the ACM tool and paste the code it gives. The rights and DOI lines come from the ACM form for your paper; never copy another paper's.

## Last check

```bash
command -v pdftotext >/dev/null || { echo "STOP: install poppler"; exit 1; }
pdftotext camera.pdf - | grep -niE 'anonymous|XXXXXXX|TODO|conference acronym' && echo "FIX leftovers" || echo "no leftovers found"
```

## Output

```text
[Camera-ready] ready / blocked
[Rights and APC] <ACM Open or amount>
[AI statements] done
[Registration] <name, date>
```

## Reverify each cycle

- Charges, dates, template.
