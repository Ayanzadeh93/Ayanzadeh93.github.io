---
name: eacl-submission
description: Use when auditing a EACL manuscript before upload. Checks the live call, the template, and anonymity.
---

# EACL: submission

EACL is a commitment target. The submission skill in this pack only checks that commitment. The upload gates live in packs/arr/skills/arr-submission.

Format: ACL two-column style, review mode on.

Length: Same ARR caps: 8 content pages long, 4 short, with Limitations outside the cap. Confirm the CFP and the EACL commitment call.

Anonymity: Follow the call. Do not leave names in a double-blind review file.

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
[EACL submission] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- Same ARR caps: 8 content pages long, 4 short, with Limitations outside the cap. Confirm the CFP and the EACL commitment call.
- ARR response, then a separate EACL commitment.
- Confirm the current EACL poster or demo track.
