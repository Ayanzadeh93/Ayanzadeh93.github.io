---
name: vis-artifact
description: Use when preparing an IEEE VIS figure, data, or code artifact. Keeps the review copy in the chosen blind mode and names a license before promising a release. Does not audit the page cap.
---

# IEEE VIS artifact

Use this for code, notebooks, and data. The PDF is `vis-submission`. Licenses are `skills/shared/datasets/`.

## Two copies

Review copy. Match the blind mode. Double-blind: no author names in the notebook, the README, or a URL in the PDF. Single-blind: names may stay, and a public URL is still a promise you must keep.

Public copy. After acceptance, add the URL and a license. Interview recordings and private data do not ship unless the people agreed to that release.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A named repo URL in a double-blind PDF | Identity leak | Remove it until camera-ready |
| "We will release the data" and the license forbids it | The promise is false | Delete the sentence |
| Notebook metadata names the author during double-blind review | The file identifies you | Clear the metadata and re-export |
| People in the data and no consent for release | Do not ship the files | Cut them |

## Output

```text
[VIS artifact] review-copy / public-copy / not releasing
[Blind mode] double / single
[URL in the review PDF] yes/no
[License] <name or missing>
[People in the files] cleared / not released / none
```

## Reverify each cycle

- Whether the form has an anonymous supplement field.
- The camera-ready link deadline.
