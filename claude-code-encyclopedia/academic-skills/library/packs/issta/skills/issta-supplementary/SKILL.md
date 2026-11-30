---
name: issta-supplementary
description: Use when fitting an ISSTA paper to 18 acmsmall pages with everything inside, writing the required Data Availability section, and choosing what the supplementary field holds. Does not format.
---

# ISSTA supplementary

Use this with the class set, because acmsmall is a single column and surprises people who come from two.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Count

18 pages for text, figures, tables, **appendix**. Excluded: the Data Availability section and references, which are unlimited. Strict: over means desk rejection. A second way to be rejected is another template. `\documentclass[acmsmall,screen,review,anonymous]{acmart}`, or the Word ones.

The limit for the final version is not given on the page. Acceptance and major revision may ask for additions. Leave half a page in January.

## Data Availability, before the references

Required. Not counted. Three things: what is available, where (anonymous link or supplementary field), and what is not, with the reason.

```text
\section*{Data Availability}
The tool, the subject images, raw runs, triage log, and analysis scripts are in the anonymous
repository <link>. Running `make table2` on a laptop recomputes Table 2 from raw runs in
about 4 minutes. The 31 proprietary subjects of Section 5.4 cannot be shared under contract;
for these we provide the configuration and per-subject results.
```

Sharing is not mandatory and it informs the decision. "Will be made available upon acceptance" is a weak version of the same sentence.

## Supplementary field or anonymous link

| | Supplementary upload | Anonymized repository |
|---|---|---|
| Anonymity | You control it | Depends on the service and links inside |
| Size | Limited by the system | Larger |
| Changes after deadline | Impossible | Possible, therefore do not |
| Use for | Triage, results, scripts | Tool with images |

The call suggests a private GitHub repository in combination with anonymous.4open.science, or the field.

## Cut, in this order

1. Background on fuzzing, symbolic execution, LLMs.
2. Research question boxes repeating their title, plus summary boxes repeating their answer. Keep one.
3. Subject table: two columns in the text, full version in the data.
4. Tool parameters: in data.
5. Per-subject plots: three that differ, the rest in data.
6. Third and fourth RQ about parameters.
7. Threats which apply to any paper.
8. Conclusion except for two sentences.

Keep: the fault, the count table, precision sample, equal-cost comparison, where it loses.

## Listings

Code in `acmsmall` at `\small` with line numbers. Delete everything not needed to see the fault, and say "simplified". Highlight by background and a margin mark, not colour only.

## Output

```text
[ISSTA space] <n>/18 including appendix, reserve <x>
[Data Availability] before references: what / where / not and why
[Supplement] field <x>, link <x>, frozen at deadline
[Cut] <items> · [Kept] fault, counts, precision, cost, losses
[Class] acmsmall, screen, review, anonymous
```

## Reverify each cycle

- Limit, exclusions, name and place of the section.
