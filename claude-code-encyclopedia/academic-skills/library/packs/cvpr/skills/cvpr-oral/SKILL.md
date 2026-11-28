---
name: cvpr-oral
description: Use when turning an accepted CVPR paper into an oral or highlight talk. Covers the slot length, one claim, one figure, and one result. Does not design the poster.
---

# CVPR oral

Use this after the session type is known. A poster uses `cvpr-poster`. The general slide structure in `skills/shared/oral-talk/` is the fallback if this file and that file disagree on storytelling. The slot length in the current CVPR presenter instructions wins.

## The talk

Confirm the minutes. An oral and a highlight are not the same length. Plan about one content slide per minute after the title and the closing slide. A short highlight is a title, the teaser, one result, and a close.

The sentence the room should repeat is the paper's claim, not the architecture name.

Show the teaser from `cvpr-writing-style`, then the one comparison from `cvpr-experiments`, then the failure case if the slot allows it. Do not tour the related-work section. Do not read captions aloud.

Put likely questions in backup slides. Do not present them. If a question asks for a number, use the ledger from `cvpr-reproducibility`. Do not invent a run on stage.

## What fails in the room

| Finding | Result | Fix |
|---|---|---|
| Slides past the slot | The result is never shown | Cut to teaser, one table, close |
| Title slide is a paper-title dump with eight logos | The claim arrives late | Put the claim in the title |
| Every ablation from the supplement | The talk is a PDF read-through | Keep the ablation that tests the claim |
| A number that is not in the paper | The talk and the proceedings disagree | Use the camera-ready cell |
| Demo video with no fallback frame | A failed HDMI cable ends the talk | Put the same frame on a slide |

## Output

```text
[CVPR oral] <minutes> minutes, confirmed: yes/no
[Claim sentence] <one line>
[Slides] <count> including title and close
[Shown] teaser, result, failure: yes/no for each
[Backup questions] <three>
[Numbers not in the camera-ready PDF] <list or none>
```

## Reverify each cycle

- Oral versus highlight length, and whether the clock includes questions.
- Slide format, aspect ratio, and the upload deadline.
- Whether a recording release is required.
- Logo and title-slide rules for that year.
