---
name: icme-artifact
description: Use when preparing code, models or demo material around an ICME paper, anonymous during review and public after. Makes one result checkable fast. Does not invent badge rules.
---

# ICME artifact

The 2027 author pages read on 7 December 2026 describe supplements and demonstrations and do not describe artifact evaluation or badges. Do not claim any.

## During review

A link to code is optional. If you give one, it must not identify you: an anonymous repository, no commit history, no account names, no download counter tied to you. Identifying links to personal or institutional sites are named in the instructions as something to avoid. The safest form is a small code folder inside the 20 MB supplement.

## What to include

- Inference on one clip or image, with the weights small enough or a note on their size.
- Expected output file and the metric script.
- Environment file with pinned versions.
- A README that names the table row being reproduced.

## After acceptance

Publish with a licence, state which data and weights may be reused, archive a release, and put the permanent link in the camera-ready. Remove personal data from samples or get consent.

## Demonstration instead

A demo is its own submission: a paper of at most 2 pages including references, with supplement video of up to 100 MB subject to system limits. The page says double-blind formatting is not required for demos, following 2025 policy and still to be confirmed. The demo proposal date listed is 16 April 2027, after paper notification, so a regular paper can be followed by a demo.

## README skeleton

```
What this reproduces: Table 2, row "ours", first dataset
Needs: <GPU memory or CPU>, <disk>, <minutes>
Run:    ./reproduce_row.sh
Expect: score within <tolerance> of expected/row.json
Not included: <data or weights> because <licence>
```

## Check anonymity of a repository

Search for institution names, cluster paths, bucket names, experiment tracker project names and author handles in configs. Notebook outputs and model checkpoint metadata keep paths. Export a fresh tree with no history before uploading.

## Media licences

Releasing generated or edited media of real people needs consent and a licence check. Prefer public domain or consented samples for the public page.

## Output

```text
[Artifact] none / supplement folder / anonymous repo
[One-result check] <command>, <minutes>
[Licence] <code, data, weights>
[Demo] planned yes/no
```

## Reverify each cycle

- Demo anonymity, length and date.
