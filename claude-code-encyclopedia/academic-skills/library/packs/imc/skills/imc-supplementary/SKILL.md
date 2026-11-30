---
name: imc-supplementary
description: Use when fitting an IMC paper to 13 or 6 pages and building the three mandatory appendix sections without using appendices as extra space. Does not invent statements.
---

# IMC supplementary

Use this with the draft in the right class.

Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/ · Call: https://conferences.sigcomm.org/imc/2027/cfp/

## Count

Technical content: 13 pages, or 6. References and appendices: unlimited. Anything above 6 is reviewed as a full paper. Body self-contained. Reviewers are not required to read any appendix other than the three below, and are even discouraged from it except for minor clarification.

## The three sections

Missing ones can cost the paper. Titles exactly: **Ethics**, **Open Science**, **Generative AI**. Revisions need them too.

**Ethics.** Always. If there is nothing: "This work does not raise any ethical issues." Otherwise by the Belmont principles:

| Question | Say |
|---|---|
| Whom could this touch? | People in data, operators, targets of probes, readers who misuse it |
| Harm and how it was reduced | Rate, aggregation, retention, opt-out |
| Consent or reason for none | And who decided |
| Review | Approved, exempt, by whom (not named), or none available and the protocol used instead |
| Vulnerabilities | What, to whom, when disclosed, state. If not disclosed, the argument |
| Benefit | For those who bear the risk |

**Open Science.** Full, partial, or no availability was declared at submission. Here: what, where, licence, how to run, environment. If not: which law, contract, or harm, and what can be given instead (aggregates, code without data, a synthetic sample, access on site). A paper can be accepted without artifacts if its contributions warrant that. A missing explanation is worse than missing data.

**Generative AI.** If, where, how, throughout research and writing: text, code, analysis, figures. Tools and versions. If none: "No generative AI tools were used."

## Proper use of other appendices

Good: insignificant features, exact parameters, the full survey, description of artifacts, table per country. Improper, by name in the instructions: plots that carry the primary evidence, or the full methodology with only a pointer in the body.

Test: remove all pages after the references and the three sections. Does each claim on page 1 still have evidence?

## Cut first

1. How the protocol works, if the RFC can be cited.
2. Description of platforms everyone uses.
3. The second list that gave the same result: a sentence with the numbers.
4. Bar charts with four bars.
5. "Roadmap" paragraphs.
6. Results without a consequence, interesting as they are.

Never: what we cannot see, rules, validation, sensitivity, dates.

## Layout

```latex
\documentclass[10pt,sigconf,letterpaper,anonymous,nonacm]{acmart}
```

Letter. Columns 9.25 by 3.33 inches, 0.33 between. At least 10-point text, at most 55 lines in a column, at least 9 point in figures. Pages numbered. Abstract of up to about 200 words. File under 15 MB. Violations are desk rejected, after a format checker that can err and a manual look.

## Output

```text
[IMC space] technical <n>/<13 or 6>
[Ethics] <one sentence / full>, disclosure <state>
[Open Science] full / partial / none because <x>, offered instead <x>
[Generative AI] none / <tools, versions, where>
[Pages removed test] every page-1 claim supported in body
[Layout] 10 pt, <=55 lines, figures >= 9 pt, letter, numbered
```

## Reverify each cycle

- Titles of the sections and what they must contain.
