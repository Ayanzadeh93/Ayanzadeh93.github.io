---
name: models-review-process
description: Use when explaining MODELS 2027 review: track criteria, desk rejection, selective author response and screening for hallucinated content. Does not estimate acceptance odds.
---

# MODELS review process

## Flow

1. Abstract, then paper, in the chosen track.
2. Desk rejection for page or format violations.
3. Review: double-anonymous in Foundations, single-anonymous in Practice.
4. Screening of all submissions for potentially hallucinated references or content; flagged cases go to a dedicated committee.
5. Author response, 19 to 21 May, for papers that could benefit.
6. Notification, 11 June.

The pages read on 2026-12-07 do not give reviewers per paper or a scoring scale. The program committee list for 2027 was still empty.

## Foundations criteria

Originality, soundness, relevance, significance, strength of validation, quality of presentation, quality of related work discussion.

| Criterion | Typical modeling complaint |
|---|---|
| Originality | Another DSL with no new idea about languages |
| Soundness | Semantics informal where the claim is formal |
| Relevance | Modeling is incidental |
| Significance | Solves a problem only the authors have |
| Validation | One toy example |
| Presentation | Unreadable metamodel figure |
| Related work | Standards and earlier transformation work missing |

## Practice criteria

Potential impact comes first. The paper must describe the context and problem, explain methods and tools concisely, and report efficacy and/or new lessons. Reviewers there ask: would this change what another team does?

## Being invited to respond

The response goes to submissions with enough support that they may be accepted. An invitation means open questions on a live paper. No invitation, by the same wording, suggests the paper did not reach that level, though only the notification is the decision.

## After acceptance

Papers are published in IEEE proceedings. Selected papers are invited to submit extended versions to Software and Systems Modeling. Foundations best papers may receive ACM and Springer best paper awards, and Practice may recognise its best. Artifact evaluation follows as an optional step.

## Mock review

Ask two colleagues, one theorist and one tool builder, to score each criterion as weak, adequate or strong before 12 March.

```text
criterion     theorist   builder   action
validation    adequate   weak      add partner models
presentation  weak       adequate  redraw Fig. 2
```

Entries are examples.

## If rejected

MODELS 2026 ran NIER and tool tracks with deadlines after the main notification, and its poster call welcomed rejected technical work. Whether 2027 does the same is not yet published. A NIER paper in 2026 needed a "Future Plans" section and was not meant for full papers short of evaluation.

## Output

```text
[Stage] drafting / under review / invited to respond / decided
[Weakest criterion] <> -> <fix or answer>
[Next date] <>
```

## Reverify each cycle

- Response eligibility, criteria, awards.
