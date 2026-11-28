---
name: arr-commitment
description: Use after an ARR meta-review, when committing a paper to ACL, EMNLP, NAACL, or EACL. Checks that the ARR cycle is finished, the meta-review allows a commitment, and the venue's commitment form is the one being filled. Does not upload a new ARR PDF.
---

# ARR commitment

Use this only after reviews and a meta-review exist. The upload gates are `arr-submission`.

The meta-review recommends. The conference decides. A 4.0 means the area chair thinks a main conference could accept the paper. It does not accept it. A 3 means Findings, not a rejection and not a main-conference acceptance. Scores are explained in the area chair guidelines: https://aclrollingreview.org/acguidelines

## When you may commit

- The ARR cycle for this version is finished. Committing during an active cycle is a dual-submission violation.
- You are not also sending a revised PDF back to ARR. Between commitment and a decision or a withdrawal, a new ARR submission of the same work is desk-rejected.
- A meta-review of 1 says do not resubmit. Do not commit that version hoping the conference will ignore it. Confirm the venue's minimum score, if it publishes one.
- A meta-review of 1.5 cannot be resubmitted to the next ARR cycle. Commitment is a different action. Read the target venue's call before you commit a 1.5.

Open the commitment form for the year, not a conference submission form from before ARR. The two are not the same upload.

## What the form is for

Commit the reviewed package: the paper, the reviews, and the meta-review. Do not swap in a different PDF unless that venue's commitment instructions allow a revision. If they allow one, list the changes. Do not add a new contribution.

Author-change text stays in the form field that asks for it, not in a public PDF.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Filling a conference submission form instead of the commitment form | The paper misses the reviewed path | Use the commitment link on this year's conference site |
| Committing while the ARR cycle is still active | Desk reject under the ARR dual-submission rule | Wait until the cycle ends, or withdraw |
| Sending a revision to ARR after committing | Desk reject until the venue decides or you withdraw | Pick one |
| Treating a meta-review of 4 as an acceptance | You stop before the venue decision | Submit the commitment and wait |
| A new paper attached as if it were the reviewed one | The reviews do not match the PDF | Commit the reviewed version, or run a new ARR cycle |

## Output

```text
[Commitment] allowed / blocked
[Venue] ACL / EMNLP / NAACL / EACL
[ARR cycle finished] yes/no
[Meta-review] <score> — recommendation, not a decision
[Form] commitment form / wrong form
[PDF] reviewed version / changed: <list>
[Also in ARR] no / yes, withdraw one
```

## Reverify each cycle

- The commitment deadline and timezone on the target conference site.
- Whether that venue accepts Findings-level meta-reviews.
- Whether a revised PDF is allowed at commitment.
- The ARR rule that commitment counts as being under review: https://aclrollingreview.org/cfp
