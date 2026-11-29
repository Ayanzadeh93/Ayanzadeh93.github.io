---
name: naacl-commitment
description: Use when committing an already reviewed ARR paper to NAACL. Checks that the ARR cycle is finished and that the form is NAACL's commitment form, not a new submission. Does not replace arr-submission.
---

# NAACL commitment

The upload already happened in ACL Rolling Review. This skill only checks the commitment to NAACL.

Run `arr-commitment` for the shared rules: the cycle must be finished, a meta-review is not an acceptance, and you cannot also resubmit the same work to ARR. Then apply the notes below.

## NAACL

Open this year's NAACL commitment page before using any date. A stored starting point is https://aclrollingreview.org/cfp. If that page is a call for papers rather than the commitment form, find the commitment link from the current NAACL site. Do not invent the deadline.

Commit the reviewed PDF, the reviews, and the meta-review. Do not attach a different paper. If NAACL allows a revision at commitment, list the changes and do not add a contribution.

A meta-review of 4.0 is a recommendation that a main conference could accept the paper. NAACL still decides. Confirm whether this year's NAACL accepts a Findings-level score of 3.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Uploading to NAACL as a new anonymous submission | The reviews are not attached | Use the commitment form |
| ARR cycle still active | Dual submission | Wait or withdraw |
| A revision also sent back to ARR | Desk reject until NAACL decides | Pick one |
| Deadline taken from a different year | Missed commitment | Open the live NAACL page |

## Output

```text
[NAACL commitment] allowed / blocked
[ARR finished] yes/no
[Meta-review] <score>
[Form URL opened] <url or not opened>
[PDF matches the reviewed paper] yes/no
```

## Reverify

- NAACL's commitment deadline, timezone, and minimum meta-review, if published.
- Whether a revised PDF is allowed.
- https://aclrollingreview.org/cfp
