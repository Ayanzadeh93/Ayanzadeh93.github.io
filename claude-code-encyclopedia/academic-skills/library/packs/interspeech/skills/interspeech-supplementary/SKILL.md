---
name: interspeech-supplementary
description: Use when preparing anonymised Interspeech supplementary files such as audio samples, split lists or extra tables, knowing they are review-only. Does not move core evidence out of the paper.
---

# Interspeech supplementary

## What the pages say

Anonymised supplementary material may be submitted. It is used for reviewing only and is not part of the final camera-ready version. Supplementary material and online resources such as repositories must not reveal the authors' identities.

The pages read on 2026-12-07 do not state a file type, a size cap or a separate deadline for it. Look at the CMT form once the portal opens, and do not plan around limits remembered from another year.

Source: https://interspeech2027.org/for_authors/prepare-a-submission/

## Consequence of review-only

Nothing in the supplement will reach readers of the proceedings. So:

- A result the claim depends on stays in the paper.
- Audio you want readers to hear later needs a public page, linked in the camera-ready once anonymity ends.
- "See supplement" in the final text becomes a dead pointer. Search for the phrase before camera-ready.

## What helps a reviewer

| Item | Why it helps | Care needed |
|---|---|---|
| Audio samples | Synthesis, conversion, enhancement claims can be heard | Random selection, stated |
| Split lists | Checks leakage | Replace identifying speaker names |
| Full per-condition tables | Backs an average | Mark which row is in the paper |
| Listening test instructions | Shows what listeners judged | Strip institution logos |
| Config files | Settles setup questions | Remove paths and user names |

## Choosing audio

Pick samples by a rule, such as a fixed random seed over the test set, and write the rule on the first line of the index. Include the baseline, the proposed system and the reference for the same utterances, loudness matched. Add two or three failure cases and label them; reviewers trust a page that shows where the system breaks.

## Anonymity sweep for a folder

```bash
D=supp
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
grep -rnIiE '/home/|/Users/|@[a-z0-9.-]+\.(edu|ac\.[a-z]+|com)|university|institute' "$D" | head -30
find "$D" \( -name '.git' -o -name '.DS_Store' -o -name '__pycache__' \) -print
command -v ffprobe >/dev/null && find "$D" -name '*.wav' -exec sh -c 'ffprobe -v error -show_entries format_tags -of default=nw=1 "$1" | sed "s|^|$1 |"' _ {} \;
```

Audio files can carry artist or software tags. If ffprobe is absent the tags were not checked, so inspect them another way.

## Voices are identity too

A recording of a co-author reading a prompt identifies them to anyone who knows the voice. Use corpus speakers or consented outside volunteers. Do not publish a voice without permission, and treat voice cloning demonstrations of real people with particular care.

## Output

```text
[Supplement] <files, total size>
[Selection rule] <seed or criterion>
[Anonymity] text, metadata, voices: clean / issues
[Paper self-sufficient] yes / no
```

## Reverify each cycle

- Allowed formats and size in the submission form.
