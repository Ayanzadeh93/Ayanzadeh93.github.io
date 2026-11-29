---
name: acl-submission
description: Audit the files against the live call before upload. Use for ACL (Natural language processing). Open the current call before treating any number in this skill as a rule.
---

# ACL: submission

ACL main-conference review goes through ACL Rolling Review. Run [arr-submission](../../../arr/skills/arr-submission/SKILL.md) for the upload gates. Use this skill for ACL-specific checks after that, and for the later commitment step.

## When to use

The user is working on an ACL paper. Task: Audit the files against the live call before upload.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://2026.aclweb.org/calls/main_conference_papers/
- Kit or companion page: https://aclrollingreview.org/

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: Official ACL style, two columns, A4.
- Length: ACL 2026 snapshot: long papers 8 pages at review and 9 at camera-ready; short papers 4 and 5. References, appendix, limitations, and ethics sit outside the limit.
- Review: Double-blind on the ARR copy, including code and demos.
- Response: Use the current ARR author-response window. Do not assume a CVPR one-page PDF.
- System: ACL Rolling Review, then a commitment step

## What is different here

A limitations section is required. In the 2026 snapshot a missing one was a desk reject. The Responsible NLP checklist is required. ARR formatting and the anthology camera-ready are not always the same step.

## Workflow

1. Compile with the official style. Count pages the way the call counts them. Search the PDF for author names and identifying URLs.
2. Apply the venue facts above. Do not import a rule from a sibling conference unless this call says the rule is shared.
3. Write the output the user can hand to a co-author. Mark every unchecked fact as unverified.
4. Stop. Do not expand into a different stage of the paper.

## Output

- The decision or the draft this skill was asked for.
- The URL that was checked.
- The items left unverified.

## Do not

- Invent page limits, scores, quotes, or results.
- Edit the official style file to win back space.
- Copy another venue's rebuttal format into this one.
- Claim this pack replaces the longer upstream pack. It is a conference-side checklist. The upstream pack is linked below.

## Sources

Rewritten for this repository. Upstream packs were used to see which stages a venue skill should cover. Their text was not copied.

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://2026.aclweb.org/calls/main_conference_papers/
- https://github.com/SimonZeng7108/ccf-conference-skills
