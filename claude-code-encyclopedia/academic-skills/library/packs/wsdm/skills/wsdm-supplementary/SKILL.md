---
name: wsdm-supplementary
description: Use when fitting WSDM content into nine pages that include appendices. Uses the free ethics section properly and the anonymous repository sparingly. Does not edit results.
---

# WSDM supplementary

Use this when the draft is eleven pages long.

Call: https://www.wsdm-conference.org/2027/cffp.html

## Counting

| Part | Counts toward 9 |
|---|---|
| Text, diagrams, tables | Yes |
| Appendices | Yes |
| Ethical considerations | No |
| References | No |
| Anonymous external repository | Not part of the paper |

For short papers the number is 4, with the same exclusions.

An appendix buys nothing. Anything worth a page is worth a page of the body, or it goes to the repository, which reviewers open at their discretion. The call says the paper should be self-contained as much as possible.

## The free section is not storage

Method details, extra results, or limitations moved into the ethics section are recognizable and irritating. Keep it on ethics: usually a half to one page. A fairness analysis with numbers is a result. Put the table in the body and interpret it in the ethics section.

## What to move to the repository

- prompts in full (the key one stays in the paper)
- hyperparameter grids
- per-dataset tables when the summary is in the body
- proofs longer than a column, with the statement and idea kept
- annotation guidelines
- extra ablations

Each with a one-line finding in the body, so that nothing depends on a click.

## What never moves

Problem trace. Split protocol. Baseline tuning. Significance. Cost. Failure analysis. The definition of success for agents.

## Cutting that improves

1. The paragraph that lists contributions again in other words.
2. A related work subsection that no result refers to.
3. Notation used once.
4. The architecture picture, when the equation is clearer, or the equation when the picture is.
5. Three datasets that behave alike, replaced by one row of ranges.
6. Case studies chosen because they look good. Keep one good and one bad.
7. Future work.

## Layout

ACM `sigconf` in review mode prints line numbers and is a little looser than the final layout. Do not fight it with negative space. Submissions that do not follow the guidelines may be rejected without review.

## Output

```text
[WSDM space] counted <n> of <9/4> · ethics <pages> · references <pages>
[Appendix] removed / moved to repository
[Ethics section] only ethics: yes/no
[Repository items] <item -> finding kept in body>
[Cut] <list>
```

## Reverify each cycle

- What counts, particularly appendices and the ethics section.
