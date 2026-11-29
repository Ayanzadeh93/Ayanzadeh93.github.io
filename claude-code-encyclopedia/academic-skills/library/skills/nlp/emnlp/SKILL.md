---
name: emnlp-checklist
description: Check an EMNLP paper submitted through ACL Rolling Review. Use for long and short limits, the required limitations section, and the empirical evaluation a reviewer will expect.
---

# EMNLP checklist

## When to use

The user is targeting EMNLP. Recent EMNLP main-conference papers are committed from ARR rather than uploaded only to EMNLP. Confirm the current call.

## Verify first

- https://2025.emnlp.org/calls/main_conference_papers/
- https://aclrollingreview.org/

The page-limit snapshot below is from EMNLP 2025. Open the edition the user is actually submitting to.

## Snapshot (EMNLP 2025)

- Long: 8 pages review, 9 camera-ready. Short: 4 review, 5 camera-ready.
- References, appendix, limitations, and ethics are outside the limit in that snapshot.
- Two-column A4 ACL style. Double-blind, through ARR.
- Limitations section required. Responsible NLP checklist included as a paper appendix in that snapshot.

## Workflow

1. Use the ACL style and the ARR checklist unless the current EMNLP call says otherwise. See `skills/nlp/acl/` for the shared ARR checks.
2. Put the evaluation next to the claim. EMNLP reviewers expect a comparison, an error analysis, or a clear reason the paper is not that kind of empirical study.
3. Name the languages, datasets, and what was not tested. Do not let "multilingual" stand for one language plus English.
4. Keep new results out of the limitations section.
5. Long pack: https://github.com/brycewang-stanford/Awesome-Journal-Skills (EMNLP-Skills).

## Output

Pass or fail for page limit, limitations, checklist placement, and whether the evaluation matches the claim.

## Sources

- https://github.com/thinkwee/BeforeSubmitSkill
- https://github.com/brycewang-stanford/Awesome-Journal-Skills
