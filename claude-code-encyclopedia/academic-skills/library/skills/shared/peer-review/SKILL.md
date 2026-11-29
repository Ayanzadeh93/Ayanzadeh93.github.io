---
name: peer-review
description: Use when writing a review of someone else's submission. Separates a factual error, missing evidence, and a preference, and keeps the review confidential. Does not draft the authors' response to their own reviews.
---

# Peer review

Use this when the user is the reviewer. If the user is answering reviews of their own paper, use that venue's author-response skill instead.

## How to review

Read the claim in the abstract first. Then check whether the paper contains the evidence for that claim. Do not review a paper you did not open.

Mark comments as:

- Factual. A wrong citation, a mislabeled metric, a result that contradicts a table.
- Missing evidence. A comparison or a control the claim needs.
- Clarity. A figure or sentence a careful reader cannot follow.
- Preference. You wanted a different paper. Say so in one line, and do not let it decide the score by itself.

The score has to match the comments. A low score with no missing-evidence comment is not a review. A high score that ignores a broken comparison is not a review.

Stay inside the venue's review form. Do not tell the authors to cite your own papers. Do not search for the authors. Do not paste the manuscript, the scores, or the discussion into a public tool or a public note.

If the paper reports a study with people, check that consent and compensation are described well enough to judge the claim. Use `skills/shared/study-ethics/` for that check. Do not invent an ethics violation from a missing sentence until you have read the venue's actual ethics rule.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Score written before the comments | The review cannot be used by an area chair | Write the comments, then the score |
| Identity guessed from the writing or a preprint | Double-blind review is broken | Delete that text |
| Manuscript pasted into a public chat or a repo | Confidentiality break | Stop and do not store the PDF in this repository |
| "Reject" because the topic is not your favorite | The authors cannot act on it | Keep one sentence, then review the claim they made |
| No statement of what you are confident about | The review reads as a list of nits | Name the part that holds |

## Output

```text
[Review] <venue form or unchecked>
[Claim as you read it] <one sentence>
[Holds] <what the evidence supports>
[Missing] <factual or missing-evidence points>
[Preference, not a reason to reject] <or none>
[Score] <only if the form requires one, and it matches the comments>
[Confidentiality] manuscript not copied out: yes
```

## Reverify

- The venue's score scale, length limit, and whether a reviewer may ask for new experiments.
- The confidentiality and large-language-model rules for that venue's reviewers.
- The deadline and the timezone on the review form.
