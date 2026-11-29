---
name: naacl-topic-selection
description: Use when deciding whether NAACL is the right venue. Names the sibling venues and the claim that does not belong here.
---

# NAACL: topic selection

The claim test: Do not upload the PDF to NAACL first. ARR reviews it. NAACL is the commitment. Run packs/arr/skills/arr-submission before this pack's submission skill.

Sibling venues: ACL, EMNLP, and EACL.

If the claim fails the test, stop and name the other venue. Do not start a template.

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
[NAACL topic-selection] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- The upload is an ARR long paper (8 content pages) or short paper (4). Limitations and ethics sit outside that cap. Confirm the current CFP. The NAACL commitment date is a second deadline.
- ARR author response for the cycle, not a CVPR one-page PDF. Commitment to NAACL is a later form.
- Confirm whether this NAACL has a poster or demo track.
