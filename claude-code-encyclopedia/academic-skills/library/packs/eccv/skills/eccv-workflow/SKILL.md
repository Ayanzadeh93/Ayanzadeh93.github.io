---
name: eccv-workflow
description: Order the work from a frozen claim through submission, response, and the meeting. Use for ECCV (Computer vision). Open the current call before treating any number in this skill as a rule.
---

# ECCV: workflow

## When to use

The user is working on an ECCV paper. Task: Order the work from a frozen claim through submission, response, and the meeting.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://eccv.ecva.net/Conferences/2026/SubmissionPolicies
- Kit or companion page: https://eccv.ecva.net/

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: Springer LNCS, single column, A4. Not the CVPR two-column style.
- Length: ECCV 2026 snapshot: 14 pages of main text at review and camera-ready. References sit outside the limit.
- Review: Double-blind, including code links.
- Response: The 2026 snapshot does not record a one-page rebuttal. Read the current policy before drafting.
- System: OpenReview

## What is different here

A paper that is 8 CVPR pages is not 8 ECCV pages. Wide CVPR figures often break in the single column.

## Workflow

1. Freeze the claim before more experiments. Then related work, the evidence, the submission audit, the response, and the camera-ready. Do not start at the template.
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
- https://eccv.ecva.net/Conferences/2026/SubmissionPolicies
- https://github.com/SimonZeng7108/ccf-conference-skills
