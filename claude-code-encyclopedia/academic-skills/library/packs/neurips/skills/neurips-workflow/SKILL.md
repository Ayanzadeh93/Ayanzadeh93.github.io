---
name: neurips-workflow
description: Order the work from a frozen claim through submission, response, and the meeting. Use for NeurIPS (Machine learning). Open the current call before treating any number in this skill as a rule.
---

# NeurIPS: workflow

## When to use

The user is working on a NeurIPS paper. Task: Order the work from a frozen claim through submission, response, and the meeting.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://neurips.cc/Conferences/2026/CallForPapers
- Kit or companion page: https://neurips.cc/public/guides/PaperChecklist

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: Official NeurIPS style, single column, letter size.
- Length: NeurIPS 2026 snapshot: 9 pages of main text for review and 10 for camera-ready. References, appendix, and the paper checklist sit outside the limit.
- Review: Double-blind across the paper, appendix, and supplement.
- Response: Recent public guidance used a per-review cap on the order of 10,000 characters. Verify the live FAQ. No identifying links.
- System: OpenReview, with an abstract deadline before the paper

## What is different here

The paper checklist has been mandatory. A missing checklist was a desk reject in the 2026 snapshot. Answer every item with a section pointer or an explicit not-applicable.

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
- https://neurips.cc/Conferences/2026/CallForPapers
- https://github.com/SimonZeng7108/ccf-conference-skills
