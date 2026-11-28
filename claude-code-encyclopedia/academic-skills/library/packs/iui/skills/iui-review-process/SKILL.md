---
name: iui-review-process
description: Use when reading IUI reviews before any rewrite. Does not draft the response.
---

# IUI: review process

Separate a factual error, missing evidence, and a preference. A score without a reason does not get a new experiment.

Response rule stored here: Use the current IUI author response. Do not assume a CVPR PDF.

Open the current call before acting on a number. If it disagrees with this skill, follow the live page.

- https://iui.acm.org/
- https://iui.acm.org/

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or page cap | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | CHI or the venue named in the topic test |
| Identity in a double-blind file | Desk reject when the call requires anonymity | Strip names, grants, and identifying URLs |

## Output

```text
[IUI review-process] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- No page limit is stored. Open the current IUI call.
- Use the current IUI author response. Do not assume a CVPR PDF.
- Confirm the current demo or poster track.
