---
name: cvpr-artifact
description: Use when preparing a CVPR code or data artifact for review and for release after acceptance. Keeps the review copy anonymous and records the license. Does not audit the paper PDF.
---

# CVPR artifact

Use this for code, data, and model files. The PDF sweep belongs to `cvpr-submission`. The ledger of the main number belongs to `cvpr-reproducibility`.

## Two copies

Review copy. Anything a reviewer can open during review has to be anonymous. No author names in the README, the file headers, the commit history you ship, or the URL. If the call does not offer an anonymous hosting option, do not put a public URL in the paper. State in the paper what you will release, without a link, unless links are allowed that year.

Public copy. After acceptance, add the real URL, the license, and the instructions that match the camera-ready paper. Do not promise a release you cannot attach a license to.

If the paper introduces data, write who can use it and what was removed. Do not release identities the collection did not clear.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Public GitHub, Drive, or project URL in the review PDF | Anonymity and extra-content risk | Remove the URL until camera-ready |
| README in the review zip names the lab or the authors | The zip breaks anonymity | Delete names, then re-zip and re-read the README |
| License missing on code you said would be released | The camera-ready promise is empty | Choose a license before you promise the release |
| Data release includes people who were not asked | Do not ship it | Cut that data, even if the paper mentions it |
| Artifact commit does not match the number in the paper | Reviewers cannot rerun the claim | Point at the commit in `cvpr-reproducibility` |

## Output

```text
[CVPR artifact] review-copy / public-copy / not releasing
[URL in the review PDF] yes/no
[README identity sweep] clean / hits
[License] <name or missing>
[Matches the main number's commit] yes/no
```

## Reverify each cycle

- Whether code or data release is required, encouraged, or optional.
- Whether anonymous supplementary hosting is provided.
- The camera-ready date by which a promised link must work.
- Dataset terms on the current author guidelines.
