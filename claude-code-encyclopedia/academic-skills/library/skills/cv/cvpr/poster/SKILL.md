---
name: cvpr-poster-draft
description: Plan a CVPR poster for the current official size and branding, then lay out one claim, one method figure, and a 60-second tour. Use after the shared poster skill when the venue is CVPR.
---

# CVPR poster (earlier draft)

Superseded by [packs/cvpr/skills/cvpr-poster](../../../../packs/cvpr/skills/cvpr-poster/). Install that one. This draft is kept for its sources.

## When to use

The poster is for CVPR. Run `skills/shared/poster/` first for the content. This skill adds the CVPR print constraints.

## Verify first

Open the current CVPR poster instructions before choosing a size or a logo. Both change.

Recent CVPR poster calls, including CVPR 2026, specified a landscape board of 84 inches wide by 42 inches tall (about 213 cm by 107 cm). Use that size only after the live page confirms it.

## Workflow

1. Set the canvas to the confirmed size, landscape. Keep content inside a safe margin so the print shop does not clip the title.
2. Use the official CVPR logo for that year. Do not reuse a logo from an older poster.
3. Follow the five-block layout from the shared poster skill. The method figure stays the largest object.
4. Type that must be read from two meters cannot sit in a caption. Put the claim in the title band.
5. Export a PDF at the board size, not a scaled A4 or a screenshot of slides.
6. Print a letter-size proof and check that the reading order still works.

## Output

- Confirmed size and the URL it came from.
- The block layout.
- Export filename and page size.

## Do not

- Assume 84 by 42 if the live instructions are missing. Say the size is unverified.
- Paste the paper PDF onto the board.

## Sources

Adapted from the CVPR 2026 poster skill, which targets this board size and an official logo. This file does not include that repository's scripts or template.

- https://github.com/yunyiliu/cvpr-2026-poster-skill
