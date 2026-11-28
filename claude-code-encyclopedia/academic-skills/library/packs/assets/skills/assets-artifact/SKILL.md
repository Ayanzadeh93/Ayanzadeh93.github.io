---
name: assets-artifact
description: Use when preparing an ASSETS code, data, or video artifact. Keeps the review copy anonymous and blocks a public release of participant data that was not cleared. Does not audit the PDF tags.
---

# ASSETS artifact

Use this for code, data, and videos. The PDF audit is `assets-submission`. Licenses are `skills/shared/datasets/`.

## Two copies

Review copy. No author names in the README, file headers, or the URL. If the call does not offer anonymous hosting, do not put a public URL in the paper.

Public copy. After acceptance, add the real URL and a license. Do not promise participant recordings, faces, or messages unless `study-ethics` says those people agreed to that release.

A derivative of someone else's data cannot be more open than the source license allows.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Public GitHub URL in the review PDF | Anonymity break | Remove it until camera-ready |
| README names the lab | The zip identifies the authors | Delete the names and re-zip |
| Release includes people who were not asked | Do not ship it | Cut those files even if the paper mentions them |
| "We will release the data" with no license | The promise is empty | Name the license or delete the sentence |

## Output

```text
[ASSETS artifact] review-copy / public-copy / not releasing
[URL in the review PDF] yes/no
[People in the files] cleared / not released / none
[License] <name or missing>
```

## Reverify each cycle

- Whether anonymous supplementary hosting exists.
- The camera-ready date by which a promised link must work.
- Institutional rules on human data.
