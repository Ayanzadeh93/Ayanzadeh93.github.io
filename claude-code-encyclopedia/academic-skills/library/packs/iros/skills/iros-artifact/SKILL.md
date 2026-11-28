---
name: iros-artifact
description: Use when preparing an IROS code or data file for review and for a later public release. Keeps the review copy anonymous and under the upload cap. Does not audit the paper PDF.
---

# IROS artifact

Use this for code and data. The PDF audit is `iros-submission`. Licenses are `skills/shared/datasets/`.

## Two copies

Review copy. No author names in the README, file headers, or a URL. If PaperPlaza has no anonymous code field, do not put a public URL in the paper. The 2026 paper cap is 6 MB. Do not hide the code inside the paper PDF to sneak past a missing field.

Public copy. After acceptance, add the real URL and a license. Do not promise logs that include people, private spaces, or a robot site you cannot share.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Public GitHub URL in the review PDF | Anonymity break | Remove it until camera-ready |
| README names the lab | The zip identifies the authors | Delete the names and re-zip |
| "Code will be released" with no license | The promise is empty | Name the license or delete the sentence |
| Code stuffed into the PDF to beat the form | The paper breaks the 6 MB cap and the anonymity rule | Keep it out |

## Output

```text
[IROS artifact] review-copy / public-copy / not releasing
[URL in the review PDF] yes/no
[License] <name or missing>
[Fits the upload] yes/no
```

## Reverify each cycle

- Whether PaperPlaza accepts a code attachment, and the size cap.
- The camera-ready date by which a promised link must work.
