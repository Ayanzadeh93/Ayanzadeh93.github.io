---
name: poster
description: Plan a conference poster around one claim, a readable figure, and a 60-second spoken tour. Use for any venue poster. For CVPR print size and branding, also use the CVPR poster skill.
---

# Poster

## When to use

The user is presenting a poster, including a CVPR, ICCV, ECCV, NeurIPS, or CHI poster. This skill plans the content. The venue checklist owns the physical size.

## When not to use

- A slide deck: use `skills/shared/oral-talk/`.
- CVPR's recent 84 by 42 inch landscape size, official logo, and print export: use `packs/cvpr/skills/cvpr-poster/` after this skill.

## Workflow

1. Confirm this year's poster size, orientation, and logo rules on the conference site before any layout. Do not reuse last year's template blindly.
2. Write one claim a stranger can read from about two meters away. That sentence is the poster title, or sits directly under a short title.
3. Use a left-to-right or top-to-bottom path with five blocks only: problem, idea, method figure, main result, how to follow up.
4. Make the method figure the largest object. Cut any paragraph longer than three lines.
5. Show one result, with the baseline named. Put extra tables in a QR code or a one-page handout, not on the board.
6. Leave a margin and a quiet area so the poster still works when people stand in front of the corners.
7. Prepare a 60-second spoken tour that follows the same path. Then prepare a 3-minute version for someone who stops.
8. Check contrast, type size, and that the poster still makes sense in grayscale. Do not rely on color alone.

## Output

- Claim sentence.
- Block list with the figure or table that occupies each block.
- The 60-second script.
- Open questions for the venue size, if the live poster instructions were not checked.

## Do not

- Shrink the paper until it fits. A poster is not a printed PDF of the paper.
- Invent a print size. If the venue page is unavailable, say so.

## Sources

Content structure is original. The CVPR-specific print workflow is credited in `skills/cv/cvpr/poster/`, adapted from https://github.com/yunyiliu/cvpr-2026-poster-skill.
