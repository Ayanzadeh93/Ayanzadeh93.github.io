---
name: cvpr-supplementary
description: Use when splitting a CVPR paper between the page-limited main PDF and the supplementary file. Covers what must stay in the body, video evidence, and anonymity of the extra file. Does not upload the paper.
---

# CVPR supplementary

Use this when the body is over the page cap or when extra figures exist. The submission audit belongs to `cvpr-submission`.

In the CVPR 2026 snapshot the body is 8 pages including figures and tables. References are outside that cap. Confirm the number and what it includes: https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines

## What stays in the body

The body has to defend the claim if the supplement is never opened. These stay in the body:

- The teaser and the method figure the claim depends on.
- The comparison table named in the abstract.
- The statement of the failure case, even if extra examples move to the supplement.

These can move:

- Additional datasets, full qualitative grids, proofs, and implementation details that the main text already summarizes.
- A video, if the current call allows one. The video is evidence. It still has to be anonymous.

Confirm whether the supplement has a later deadline than the paper. A later deadline does not allow changes to the main PDF after the paper deadline. Confirm the size and format caps. Do not guess them.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The only support for the abstract's claim is in the supplement | Reviewers can ignore the claim | Move that support into the body |
| Supplement contains author names, a lab logo, or a public code URL | Anonymity failure | Strip it. The extra file is still under review |
| Video narrated with names or a non-anonymous demo URL | Same failure, easier to miss | Watch the video with the sound on before upload |
| Main PDF edited after the paper deadline because the supplement changed | The paper and the supplement no longer match the submitted version | Stop. Put new material only where the call still allows edits |
| Supplement larger than the posted cap | The file is not reviewed, or the upload fails | Cut grids, do not compress the main paper's margins |

## Output

```text
[CVPR supplement] body stands alone: yes/no
[Moved out of the body] <list>
[Still only in the supplement but required by the claim] <list or none>
[Video anonymous] yes/no/no video
[Cap checked] <URL or not checked>
```

## Reverify each cycle

- The supplementary deadline versus the paper deadline.
- Allowed formats, page or file-size caps, and whether a video is allowed.
- Whether reviewers are told they may skip the supplement.
- Anonymity rules for the extra file. Assume they match the paper until the call says otherwise.
