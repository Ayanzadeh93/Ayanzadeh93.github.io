---
name: ease-supplementary
description: Use when fitting an EASE paper in ten pages including appendices plus two of references, or six all in, and moving instruments and detail to an anonymous package. Does not cut method.
---

# EASE supplementary

Use this when the draft has twelve pages.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## Count

| Track | Pages | Includes | Extra |
|---|---|---|---|
| Research | 10 | Figures, tables, **appendices** | Up to 2, only references |
| Short, emerging | 6 | Everything, references and appendices | None |
| Vision | 6 | Figures, tables, references | None |
| Poster | 2 | Everything | None |

`\documentclass[sigconf,review,anonymous]{acmart}` with the `\acmConference` line of the call. Deviation may lead to desk rejection.

There is no free appendix. Detail goes into the replication package, which is anonymous and which reviewers may open.

## What must stay

Those attributes that the standard calls essential. Copy its list and mark where each is. If it is only in the package, a reviewer who does not open it will tick "no".

| Stay | Package |
|---|---|
| Design figure | Full protocol |
| Sampling and flow numbers | Recruitment texts |
| Key items verbatim | Whole questionnaire or guide |
| Analysis plan and deviations in short | Scripts, all models |
| Main table with intervals | Further outcomes |
| Themes with one quote each | Codebook, more quotes |
| Included studies: count and quality | List with extraction |
| Threats specific to the study | Generic ones nowhere |

## Cutting

1. Motivation by market size or famous failures.
2. Explanation of statistics in textbooks.
3. Both a table and a figure of the same numbers.
4. Demographics not used.
5. Repeated statement of research questions (three times is usual, two suffice).
6. "Answer to RQ1" boxes repeating the paragraph above.
7. Future work.

## From ten to six

Choose one question. A short paper is judged on insight and potential with adequate grounding. Not ten pages at smaller type.

## Figure economy

One figure for design, one for the main result with raw data visible (points, not bars), one for exploration if needed. Legible in print, shapes besides colour.

## References page

Two pages with **only** references. A leftover of the conclusion on page 11 is a violation.

## Output

```text
[EASE space] track <x>, <n>/<10+2 or 6 or 2>, appendices inside
[Essential attributes in text] <n of n>
[Package] protocol, instruments, scripts, codebook: anonymous
[Page 11-12] references only
[Cut] <items> · [One question] (short) <x>
```

## Reverify each cycle

- Pages per track.
