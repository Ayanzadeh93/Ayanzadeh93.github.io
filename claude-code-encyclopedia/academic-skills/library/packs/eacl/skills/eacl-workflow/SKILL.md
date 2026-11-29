---
name: eacl-workflow
description: Use when ordering work toward EACL. Hands off to the stage skill instead of writing the paper.
---

# EACL: workflow

Freeze the claim with the topic-selection skill. Then experiments, related work, the submission audit, the response, and camera-ready.

EACL is a commitment target. A paper is reviewed through ACL Rolling Review (ARR) and then committed to EACL. `eacl-submission` audits the manuscript before the ARR upload, and `eacl-commitment` checks the commitment afterwards. The upload gates live in packs/arr/skills/arr-submission.

Open the current call before acting on a number. If it disagrees with this skill, follow the live page.

- https://aclrollingreview.org/cfp
- https://aclrollingreview.org/authorchecklist

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or page cap | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | ACL or the venue named in the topic test |
| Identity in a double-blind file | Desk reject when the call requires anonymity | Strip names, grants, and identifying URLs |

## Output

```text
[EACL workflow] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- Same ARR caps: 8 content pages long, 4 short, with Limitations outside the cap. Confirm the CFP and the EACL commitment call.
- ARR response, then a separate EACL commitment.
- Confirm the current EACL poster or demo track.
