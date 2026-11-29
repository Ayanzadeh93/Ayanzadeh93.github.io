---
name: datasets
description: Use when a paper builds, reuses, or promises a dataset or a model release. Checks the license, the split, and whether people in the data agreed to the release. Does not audit a conference PDF.
---

# Datasets and licenses

Use this before the paper promises that code or data "will be released." The anonymous review copy is handled by the venue's artifact skill.

## Before the promise

Write four facts:

- Where the data came from, and the license or terms you are allowed to pass on. A download link is not a license.
- Whether the data includes people, faces, voices, or private messages. If it does, run `skills/shared/study-ethics/` before you plan a public release.
- The split: which files are train, validation, and test. Do not call a random subset the official test set.
- The license you will attach. If you cannot name one, the paper cannot promise a release.

The review PDF should not contain a public repository URL unless that year's call allows it. Say what will be released, without a link, until camera-ready.

A derivative dataset cannot use a more permissive license than the source allows. If the source forbids redistribution, do not write "we will release the data."

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Code and data will be released" with no license | The camera-ready promise is empty | Name the license or delete the sentence |
| People in the data and no statement of consent for this release | Do not ship the files | Cut those records, or do not release |
| Test ids used to pick the checkpoint | The reported number is inflated | Select on validation and say so |
| Official split renamed or silently filtered | Other papers cannot compare | State the exact ids that were removed |
| Review PDF links to a named lab repository | Anonymity break | Remove the link until the camera-ready step |

## Output

```text
[Dataset] <name or "reused: ...">
[Source terms] <license or unknown>
[People in the data] yes/no
[Release license] <name or none>
[Split] <files or missing>
[Promise in the paper] matches the license: yes/no
```

## Reverify

- The source dataset's current license, not a blog summary.
- The venue's rule for anonymous artifacts and for camera-ready links.
- Institutional rules on releasing human data. This skill is not those rules.
