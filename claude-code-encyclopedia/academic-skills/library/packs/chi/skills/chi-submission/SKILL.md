---
name: chi-submission
description: Use when auditing a CHI papers submission before upload. Checks the single-column anonymous ACM template, word length against the contribution, anonymity that does not hide prior citations, and the study-ethics statement. Does not write the resubmission.
---

# CHI submission

Use this on the papers track. Other CHI tracks have their own calls. If the paper is accessibility research, also read `chi-access-submission` and `study-ethics`.

- Anonymization: https://chi2026.acm.org/chi-anonymization-policy/
- Length and contribution types: https://chi2026.acm.org/guide-to-reviewing-papers/
- Formats: https://chi2026.acm.org/chi-publication-formats/

CHI 2026 snapshot for the papers track: abstract metadata and the full paper are different deadlines. Reviews are released, then authors resubmit. That is not a one-page CVPR rebuttal. The dates on the anonymization page for that cycle were 4 September 2025 for metadata, 11 September 2025 for the PDF, 4 November 2025 for reviews, and 4 December 2025 for resubmission. Confirm the cycle you are in.

## Template and length

Review uses a single-column ACM manuscript. Anonymous LaTeX:

```latex
\documentclass[manuscript,review,anonymous]{acmart}
```

Changing the author-block color is not anonymization. The published layout is `sigconf`, later. Do not submit that for review.

CHI 2026 does not set a hard page cap. Length has to match the contribution. Authors say whether the paper is short (under 5,000 words), a typical long paper (about 7,000 to 8,000), or excessively long (over 12,000). Count the main text, not references, figures, or tables. A paper that is long because it is repetitive can be rejected. A paper that is short because it omitted the study or the related work can be rejected. Do not shrink the template to change the count.

Name the contribution in the introduction: empirical, artifact, methodological, theoretical, or dataset. A thin related-work section is a review risk. Confirm any desk-reject rule on the current PC page before you call it one.

## Anonymity and ethics

Remove names and affiliations from the title and header, and from the PDF metadata. Acknowledgements of people and grants wait. Cite your own work in the third person, and leave the citations themselves visible.

Do not write a detailed study site or an IRB protocol number that identifies the lab. Say that ethics review happened, or that it was not required, without the identifier. If people took part, run `skills/shared/study-ethics/` and put the true statement in the paper: who, consent, compensation, and what was recorded. Do not invent an approval number.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| `sigconf` or a two-column PDF submitted for review | Reviewers are not reading the review format | Rebuild as `manuscript,review,anonymous` |
| Author names hidden by color, or left in the PDF metadata | Anonymization failure | Remove them. Check the Author field |
| "As described in our previous work" | Identity leak | Third person. Keep the real citation |
| Word count incommensurate with the contribution | Rejection under the 2026 length rule | Cut repetition, or add the missing study detail |
| Human study with no consent or compensation statement | Reviewers cannot judge the study | Run `study-ethics` |
| IRB institution and protocol number in the review PDF | Identity leak | Generalize until camera-ready |
| A new contribution added only in the later resubmission | The instructions say not to add content reviewers did not ask for | Keep the resubmission to the requested fixes |

## Output

```text
[CHI submission] ready / blocked
[Template] manuscript anonymous / wrong
[Length class] short / typical / excessive / not counted
[Contribution type] <name>
[Anonymity] clean / hits
[Study ethics] not a human study / complete / missing
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- Metadata deadline, paper deadline, review release, and resubmission deadline.
- The word bands and what they exclude.
- The document-class line.
- Subcommittee choice. Accessibility papers still use this checklist plus the access checks.
- The rights form. It is not part of this PDF audit.
