---
name: wacv-workflow
description: Order the work from a frozen claim through submission, response, and the meeting. Use for WACV (Computer vision). Open the current call before treating any number in this skill as a rule.
---

# WACV: workflow

## When to use

The user is working on a WACV paper. Task: Order the work from a frozen claim through submission, response, and the meeting.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://wacv.thecvf.com/
- Kit or companion page: https://wacv.thecvf.com/

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: CVF two-column family in recent years. Download that year's kit. Do not assume the CVPR style file is legal.
- Length: No page limit is stored here. A reliable snapshot was not available when this pack was written.
- Review: Confirm double-blind status on the current call, then strip names, acknowledgements, and identifying links.
- Response: Do not assume a CVPR one-page PDF. Read the current WACV rebuttal rule.
- System: OpenReview, unless the current call says otherwise

## What is different here

State the application setting in the introduction. Reviewers expect a concrete vision application, not only a benchmark increment.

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
- https://wacv.thecvf.com/
- https://github.com/SimonZeng7108/ccf-conference-skills
