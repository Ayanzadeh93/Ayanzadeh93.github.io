---
name: chi-checklist
description: Check a CHI paper for contribution type, related work, and the current ACM template. Use for general CHI submissions. For an accessibility paper at CHI, also use the CHI accessibility skill.
---

# CHI checklist

## When to use

The user is writing a CHI paper or a CHI accessibility paper's general CHI layer. Accessibility-specific study and framing checks live in `skills/accessibility/chi-accessibility/`.

## Verify first

Open the current CHI call for papers. CHI length, subcommittee list, and anonymity rules change. This skill does not store a page limit.

- https://chi.acm.org/

Recent CHI papers are published in the Proceedings of the ACM on Human-Computer Interaction. Confirm the current publication path and template. Use the official ACM template, not a two-column ML style.

## Workflow

1. Name the contribution type in the introduction: empirical study, artifact or system, methodological, theoretical, or a dataset. A paper that is vague about this is hard to review.
2. Write related work with `skills/shared/related-work/`, and include the HCI family a CHI reviewer actually reads: recent CHI, plus UIST, CSCW, DIS, IUI, IMWUT, or ASSETS when they are the real neighboring work.
3. A CHI related-work skill in Awesome-Journal-Skills treats a thin literature review as a frequent assisted desk-reject reason. That claim comes from that pack. Verify it against the current CHI PC page before repeating it as policy.
4. Describe participants, procedure, and analysis well enough that another group could rerun the study protocol. Do not invent quotes or counts.
5. Remove author identity from the review PDF, supplementary video, and OSF or GitHub links if the year is double-anonymous. Confirm the current anonymity rule.
6. Do not copy the existing 12-skill CHI pack. Link it: https://github.com/brycewang-stanford/Awesome-Journal-Skills (CHI-Skills). A shorter CHI skill is also in https://github.com/SimonZeng7108/ccf-conference-skills.

## Output

The contribution type, the neighboring venues that were searched, and a pass or fail for template and anonymity, with the call URL.

## Sources

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://chi.acm.org/
