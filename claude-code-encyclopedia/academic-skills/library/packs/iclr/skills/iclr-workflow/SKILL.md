---
name: iclr-workflow
description: Order the work from a frozen claim through submission, response, and the meeting. Use for ICLR (Machine learning). Open the current call before treating any number in this skill as a rule.
---

# ICLR: workflow

## When to use

The user is working on an ICLR paper. Task: Order the work from a frozen claim through submission, response, and the meeting.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://iclr.cc/Conferences/2026/AuthorGuide
- Kit or companion page: https://iclr.cc/Conferences/2026/CallForPapers

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: Official ICLR style, single column, letter size.
- Length: ICLR 2026 author guide: 9 pages of main text at submission, 10 during discussion and camera-ready. References do not count. The appendix may be long, and reviewers are not required to read it.
- Review: Double-blind, including the supplement. An arXiv preprint does not by itself break anonymity if it is cited in the third person.
- Response: The 2026 discussion window allowed a revised PDF. Area chairs could ignore a paper that became substantially different. Confirm whether this year still allows a PDF revision.
- System: OpenReview

## What is different here

Do not hide the experiment that supports the claim only in the appendix.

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
- https://iclr.cc/Conferences/2026/AuthorGuide
- https://github.com/SimonZeng7108/ccf-conference-skills
