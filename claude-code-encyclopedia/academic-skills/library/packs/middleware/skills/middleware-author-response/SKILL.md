---
name: middleware-author-response
description: Use when writing the Middleware rebuttal or the cover for a minor or major revision. Answers by contract line and maps every revision task. Does not add features.
---

# Middleware author response

Use this in two situations, with different rules.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## 1. Rebuttal

For papers not rejected early. Windows: 3 to 7 March 2027 and 18 to 22 August 2027. The call gives no length or content rule: read HotCRP. Assume reviewers will give it five minutes.

Order by what could change the decision. Use the contract line as a heading:

```text
BREAKAGE (R1, R3): controller failure
The program above sees a retryable error and no lost message (contract, line 5).
Fig. 11 shows leader loss at t=120 s: 0 of 2.1M messages lost, 340 ms pause. R3 asked
about loss of two: the quorum is gone and writes stop, as Sec. 3.4 states.

RANGE (R2): one cloud
We have the same runs on a second provider (not in the paper): overhead 4.1% there,
3.6% in the paper. We can add a column to Table 3.
```

Invented numbers. What to imitate: the promise, the evidence, the boundary. Name who asked. New data only if they answer a question, unless the form says otherwise, and labelled as new.

Do not argue type by rank: for a deployment paper, quote its criteria and show the lesson.

A rebuttal can move reject to major revision. Make that easy: propose the tasks. "If the committee wishes, we can add X and Y by the summer cycle." Only what you would do.

## 2. Revision

Minor: a list of necessary changes. Major: revision tasks. In both cases the list is the contract now.

| Task (quoted) | Done | Where | Result | Claim changed |
|---|---|---|---|---|

Put this table first in the cover text. Then, for each, two or three sentences. Then a list of other changes, short. Deliver a marked version even if not asked.

Rules of thumb: every task answered in their order; unfavourable results shown with the claim reduced; partial ones marked partial with a reason; no new mechanism; abstract and introduction changed wherever a result changed.

For a major revision the subtitle gets the new cycle and number. Check with the chairs how to link it to the old submission.

## Both

Anonymous, again in new figures and links. AI use in the revision is disclosed like the rest. A new experiment with users may make the ethics section necessary now.

```bash
wc -w rebuttal.txt
grep -nEi 'our (previous|earlier)|github\.com|[0-9]{12}|arn:|\.internal' rebuttal.txt || echo "no identity pattern"
```

Twelve digits in a row are often a cloud account.

## Output

```text
[Middleware response] rebuttal / minor / major · due <date>
[Lines answered] <contract line: reviewers -> evidence>
[Offered tasks] <list> / none
[Task table] done <n>, partial <n>, claim changed <n>
[Marked copy] yes · [Subtitle] updated
[Anonymous, AI, ethics] rechecked
```

## Reverify each cycle

- Rebuttal length and content rules, revision submission steps.
