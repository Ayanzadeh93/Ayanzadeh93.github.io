---
name: rss-artifact
description: Use when preparing RSS code or a demo for review and for a later public release. Names a license before the paper promises a release. Does not audit fonts in the PDF.
---

# RSS artifact

Use this for code, data, and the demo package. The PDF is `rss-submission`. Licenses are `skills/shared/datasets/`.

## Two copies

Review copy. If that year is anonymous, no author names in the README and no public URL in the PDF. If that year is not anonymous, still do not promise a URL you will not keep up.

Public copy. After acceptance, add the URL and a license. A derivative cannot be more open than the source license allows.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Code will be released" with no license | The promise is empty | Name the license or delete the sentence |
| Public URL in an anonymous review PDF | Identity leak | Remove it until camera-ready |
| Demo credentials or a private lab address in the zip | Do not ship it | Remove them |
| README names the group during anonymous review | The zip identifies the authors | Delete the names and re-zip |

## Output

```text
[RSS artifact] review-copy / public-copy / not releasing
[Anonymous year] yes/no/unchecked
[URL in the review PDF] yes/no
[License] <name or missing>
```

## Reverify each cycle

- The review mode.
- The camera-ready date for a promised link.
