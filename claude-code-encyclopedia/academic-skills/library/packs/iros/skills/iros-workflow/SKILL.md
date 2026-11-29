---
name: iros-workflow
description: Use when ordering an IROS campaign from a frozen claim through PaperPlaza, the optional video, and the final PDF. Does not write those files.
---

# IROS workflow

Use this to sequence the work. Hand off to the stage skill.

IROS 2026 snapshot, from https://2026.ieee-iros.org/contribute/call-for-papers/: paper submissions 2 March 2026. A submission may be modified, but not started, through 5 March. Optional video re-upload is stated as 5 March 2026, 23:59 PST, and the date table also lists 7 March for paper videos. Confirm which date is live. Acceptance notice 16 June 2026. Oral-format preference 30 June 2026. Final papers 16 July 2026. The meeting is in Pittsburgh, 27 September to 1 October 2026.

## Order of work

1. Freeze the claim with `iros-topic-selection`. Name the robot or the simulator.
2. Lock the result with `iros-experiments` and the ledger in `iros-reproducibility`.
3. Write related work with `iros-related-work`.
4. Run `iros-submission` on the PDF. The file cap in the 2026 call is 6 MB.
5. If you have a video, run `iros-supplementary`. It is optional. It is not a second paper.
6. After reviews, run `iros-review-process`, then `iros-author-response` only if that year has a response.
7. After acceptance, run `iros-camera-ready`, then `iros-oral`.

The call asks authors to review. Treat that as a separate duty. It is not part of the PDF.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A new PaperPlaza submission after the "modified but not started" cutoff | The paper misses the deadline | Stop. Do not open a new submission |
| Video treated as mandatory | Time spent on the wrong file | The 2026 call says the video is optional |
| Final PDF started from the anonymous file without removing the censor | Camera-ready has no authors | Use `iros-camera-ready` |
| Reviewing duty forgotten until the last day | The authors' own papers can be blocked if that year enforces it | Confirm the rule and the quota |

## Output

```text
[IROS workflow] <stage>
[Robot or simulator named] yes/no
[PDF under 6 MB] yes/no/not built
[Video] none / within the cap / over
[Next skill] iros-<stage>
```

## Reverify each cycle

- Paper, modification, video, notification, and final-paper dates, with timezones.
- Whether authors must review, and how many papers.
- https://2026.ieee-iros.org/contribute/call-for-papers/
