---
name: cikm-author-response
description: Use when someone expects a CIKM rebuttal. The 2026 schedule has none, so this answers objections inside the paper beforehand and structures the revision afterwards. Does not address reviewers.
---

# CIKM author response

The published 2026 review schedule for full papers goes from reviews to discussion, meta-review, and decision. Authors see nothing in between: https://cikm2026.diag.uniroma1.it/full-research-papers/

Check the next edition. CIKM changes hosts and practices each year.

## Before submission: three letters you will not send

Write three short objections, one per community, as their harshest member would. Then place the answer in the paper.

**Data management.** "Ten thousand rows on one thread. What happens with updates?" Answer: scale curve, update cost, production engine as baseline, or a limit stated in the introduction.

**Retrieval.** "The first stage is weak, and metrics come from a model." Answer: strong lexical and dense first stages, human sample with agreement, significance.

**Knowledge.** "Who says these facts are right?" Answer: stratified labelled sample, precision by type with interval, errors by kind.

Add a fourth. **Responsible AI.** "Whose data, who is harmed, what did the tools do?" Answer: sources, licence, disclosure, limits.

Give the paper to someone from each, and ask only: does it answer your objection, and on which page? If they need more than a minute to find it, move it.

## After the decision

Nothing is sent to reviewers. Two kinds of message to the chairs are legitimate: an error in your own paper, and evidence of a process problem.

## Revision as a table

| Objection | Who | Kind | Change | Where | Evidence |
|---|---|---|---|---|---|

Fill it within a week. Mark which rows the next venue's community would also raise. The others may be dropped without regret.

If the next venue asks about earlier submissions, summarize from this table. Reviews stay confidential.

## The nominated reviewer

One of you reviewed for CIKM this year. Ask what they saw in other submissions: which objections recurred, which papers survived. They may not disclose content or identities. They can say what convinced them, and it is the best training you have.

## Output

```text
[CIKM response] rebuttal: none in <year>, checked <date>
[Pre-empted] data p.<n> · retrieval p.<n> · knowledge p.<n> · responsible p.<n>
[Found within a minute] <n of 4 readers>
[Chair message] none / <kind>
[Revision table] rows <n>, relevant to next venue <n>
```

## Reverify each cycle

- The review schedule on the call page.
