---
name: iros-supplementary
description: Use when deciding whether an IROS paper needs the optional one-minute video. Keeps the claim in the PDF and checks the video size, length, and anonymity.
---

# IROS supplementary

The PDF has to stand if nobody watches the video. The 2026 call says a video is optional: 1 minute, at most 10 MB, MPG, MPEG, or MP4. Confirm on https://2026.ieee-iros.org/contribute/call-for-papers/.

The same page gives two video dates: re-upload by 5 March 2026, 23:59 PST, and a date-table entry of 7 March 2026. Use the date on the live page the day you upload.

## What stays in the paper

- The platform, the task, and the number the abstract quotes.
- The failure case, even if the video shows only the success.

The video can show motion that a figure cannot. It cannot introduce a result that is absent from the PDF. No author faces, lab signs, or spoken names if the review is double-anonymous.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The abstract's result exists only in the video | Reviewers who skip it miss the claim | Move the number into the PDF |
| Video over 1 minute or 10 MB | The upload can be rejected | Cut it |
| A face, a lab logo, or a name in the audio | Anonymity failure | Cut or mute it, then watch it again |
| A new PaperPlaza video after the live cutoff | The attachment is late | Do not upload it |

## Output

```text
[IROS video] none / within caps / blocked
[PDF stands alone] yes/no
[Identity in the video] clean / hits
[Date used] <the live date, or not opened>
```

## Reverify each cycle

- Length, size, codecs, and the deadline.
- Whether a video is still optional.
- https://2026.ieee-iros.org/contribute/call-for-papers/
