---
name: assets-submission
description: Use when auditing an ASSETS technical paper before upload. Checks the single-column manuscript template, anonymity, third-person self-citation, word count, and whether the PDF is accessible. An inaccessible PDF is a desk reject. Does not write the rebuttal.
---

# ASSETS submission

Run this on the built paper. Venue choice is `assets-topic-selection`. Studies with people also need `study-ethics` before this audit.

- Technical papers: https://assets26.sigaccess.org/technical_papers.html
- Call: https://assets26.sigaccess.org/call_for_papers.html
- ACM template: https://authors.acm.org/proceedings/production-information/preparing-your-article-with-latex

## Format

ASSETS 2026 technical papers use a single-column ACM manuscript template, Word or LaTeX. For an anonymous LaTeX submission the class line used in recent ASSETS years is:

```latex
\documentclass[manuscript,review,anonymous]{acmart}
```

Confirm that line on the current template page. Do not submit the two-column `sigconf` layout for review. Do not edit margins.

Most accepted technical papers in the 2026 snapshot are 7,500 to 10,000 words. Short papers are 4,000 to 5,000. References do not count. Confirm whether this year turned that guidance into a hard limit. Deadline in that snapshot: 22 April 2026, 23:59 Anywhere on Earth.

## Anonymity

Remove names, affiliations, and contact details from the paper, the supplement, and the video. Cite prior work in the third person, and leave the bibliography entries intact. Acknowledgements of people and grants wait. An IRB protocol number or a university name can identify you. Say that review happened, without the identifier, until camera-ready.

## The PDF has to be accessible

The 2026 technical-paper page says paper submissions that are not accessible will be desk-rejected. Check, and do not claim a pass you did not run:

- The PDF is tagged. A file that is only a picture of text fails.
- Headings are headings, in order.
- Figures have alternative text that states the finding, not "figure 1."
- The reading order matches the visual order.
- Tables are tables, not images of tables.

Questions about making the file accessible go to the year's accessibility chairs, not to a guess. The 2026 address published on the page is access-assets26@acm.org. Confirm it.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| PDF is not accessible | Desk reject under the 2026 page | Tag it, add alt text, fix the reading order |
| Two-column review PDF, or a modified template | Rejected without review when the call says so | Rebuild as `manuscript` |
| Names, a lab logo, or an identifying video | Anonymity failure | Strip them from the paper and the supplement |
| "Our previous paper" | Anonymity failure | Third person. Keep the real citation |
| Bibliography replaced with Anonymous | Reviewers cannot see the prior work | Restore the references |
| Human study with no ethics statement | Reviewers cannot judge the study. Some venues desk-reject this | Run `study-ethics` and write the true statement |
| Word count far outside the posted guidance, if this year enforces it | Out of scope for the track | Cut, or move to the short track |

## Output

```text
[ASSETS submission] ready / blocked
[Template] manuscript anonymous / wrong
[Words] <count> excluding references / not counted
[Anonymity] clean / hits
[PDF accessible] checked pass / checked fail / not checked
[Study ethics] not a human study / complete / missing
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The deadline, timezone, and word-count rule.
- The document-class options.
- The accessibility requirement and the chairs' address.
- Whether experience reports are anonymous. Do not use this technical-paper checklist for that track until you have read it.
- ORCID. Accepted papers in the 2026 call need one.
