---
name: icml-workflow
description: Order the work from a frozen claim through submission, response, and the meeting. Use for ICML (Machine learning). Open the current call before treating any number in this skill as a rule.
---

# ICML: workflow

## When to use

The user is working on an ICML paper. Task: Order the work from a frozen claim through submission, response, and the meeting.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://icml.cc/Conferences/2026/AuthorInstructions
- Kit or companion page: https://icml.cc/Conferences/2026/CallForPapers

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: Official ICML style, two columns, letter size. LaTeX only in the 2026 instructions.
- Length: ICML 2026 author instructions: the main body over 8 pages is rejected. Camera-ready allows one extra body page. References, the impact statement, and the appendix sit outside the review limit.
- Review: Double-blind. No acknowledgements, grant numbers, or identifying links. Cite prior work in the third person.
- Response: Recent public guidance capped each response near 5,000 characters. Verify the live FAQ. No shortened URLs.
- System: OpenReview, abstract first

## What is different here

The impact statement is required, unnumbered, and placed before the references. It should name a plausible use and a plausible harm, not a slogan. Camera-ready needs the publishing release.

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
- https://icml.cc/Conferences/2026/AuthorInstructions
- https://github.com/SimonZeng7108/ccf-conference-skills
