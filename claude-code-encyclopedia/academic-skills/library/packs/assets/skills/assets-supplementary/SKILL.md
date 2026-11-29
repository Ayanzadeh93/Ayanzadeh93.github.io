---
name: assets-supplementary
description: Use when splitting an ASSETS paper between the main file and extra material. Keeps the claim in the main paper and requires the supplement and the video to be anonymous and accessible.
---

# ASSETS supplementary

The main paper has to stand if the extra file is never opened. ASSETS 2026 requires the paper, the supplemental materials, and video figures to be anonymized. Confirm on https://assets26.sigaccess.org/technical_papers.html

## What stays in the paper

- The access barrier and who it is for.
- The task and the result the abstract quotes.
- The failure case, even if extra examples move.

These can move: additional participants' transcripts that are not needed for the claim, extra system diagrams, and a video. The video is evidence. It is still anonymous, and it still needs captions or an audio description if the call requires the submission to be accessible. The paper page says an inaccessible submission is desk-rejected. Treat the video as part of that submission until the call says otherwise.

Do not put the only support for the claim in the supplement.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The abstract's result exists only in the supplement | Reviewers can miss it | Move it into the paper |
| A face, a lab, or a name in the video | Anonymity failure | Cut or blur it, then watch it again |
| Video with no captions | The extra file fails the same access bar as the PDF | Caption it, or do not submit it |
| Participant audio people did not agree to share | Do not ship it | Remove the clip |

## Output

```text
[ASSETS supplement] paper stands alone: yes/no
[Video] none / anonymous and captioned / blocked
[Identity in the extra files] clean / hits
```

## Reverify each cycle

- File types and size caps.
- Whether videos must be captioned.
- Whether reviewers may ignore the supplement.
