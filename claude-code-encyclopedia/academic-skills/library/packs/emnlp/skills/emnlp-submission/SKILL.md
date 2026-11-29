---
name: emnlp-submission
description: Audit the files against the live call before upload. Use for EMNLP (Natural language processing). Open the current call before treating any number in this skill as a rule.
---

# EMNLP: submission

EMNLP commitment is not the upload. Run [arr-submission](../../../arr/skills/arr-submission/SKILL.md) for the ARR format, Limitations, and checklist gates. Use this skill for the EMNLP commitment.

## When to use

The user is working on an EMNLP paper. Task: Audit the files against the live call before upload.

Use the other skills in this pack for the other stages. Shared talk and poster structure, if you need the general version, lives in `skills/shared/oral-talk/` and `skills/shared/poster/`.

## Verify first

Open the current call. If it disagrees with this skill, follow the live page and say this skill is stale.

- Call: https://2025.emnlp.org/calls/main_conference_papers/
- Kit or companion page: https://aclrollingreview.org/

## Venue facts stored with this skill

These are snapshots or pointers, not a promise for the next cycle.

- Format: ACL two-column style, A4, unless the current call says otherwise.
- Length: EMNLP 2025 snapshot: long papers 8 pages at review and 9 at camera-ready; short papers 4 and 5. References, appendix, limitations, and ethics sit outside the limit.
- Review: Double-blind through ARR.
- Response: Use the current ARR response window for the cycle being committed.
- System: ACL Rolling Review, then an EMNLP commitment

## What is different here

Put the evaluation next to the claim. Name the languages and datasets. Do not let the word multilingual stand for English plus one other language.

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
- https://2025.emnlp.org/calls/main_conference_papers/
- https://github.com/SimonZeng7108/ccf-conference-skills
