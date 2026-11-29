---
name: cav-artifact
description: Use when preparing a CAV review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF.
---

# CAV artifact

Use this for code, data, or a proof package. The claim still has to live in the paper.

Artifact evaluation is after acceptance and is not required. Do not promise a public tool in an anonymous regular paper unless the call allows the link. At camera-ready, link only what you will release.

## Before you upload either version

1. Review copy: no author name in a URL, a filename, or a README inside the archive, if the paper is anonymous.
2. Write the license or write that there is no release. Do not leave this for camera-ready day.
3. Check that the paper's result still holds if the reviewer never opens the archive.
4. Camera-ready: replace the anonymous pointer with the public one, or delete the sentence.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| A named repository in an anonymous review PDF | Identity leak | Remove it until camera-ready, unless the call allows it |
| The paper promises a release you will not make | The artifact claim is false | Delete the promise or name the license and the date |
| The result exists only in the artifact | Reviewers who skip it cannot check the claim | Put the result in the main file |

## Output

```text
[CAV artifact] link / no link
[License] <name or not set>
[Camera-ready URL] <url or withheld>
```

## Reverify each cycle

- Whether this year has artifact evaluation, and whether it is required.
- The rule for links in the review PDF.
