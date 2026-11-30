---
name: oopsla-author-response
description: Use when OOPSLA has opened the author response, or when writing the explanation and diff for a minor or major revision. Does not add a new claim or break anonymity.
---

# OOPSLA author response

Use this after `oopsla-review-process` has ranked the comments.

Process: https://2027.splashcon.org/track/splashoopsla2027

OOPSLA 2027 windows: 1 to 5 December 2026 for Round 1, 15 to 19 June 2027 for Round 2, AoE. The call does not give a word limit, so none is stored here. Read the limit on the HotCRP form before drafting.

## The response

Lead with the two or three points that can change the outcome, scope doubts first. For each: the reviewer and the question, the answer in the first sentence, the page and line or the logged run, and the edit you will make. Then short answers for the rest, so nobody feels skipped. Answer a shared question once and name everyone who asked.

Offer to change the paper in ways a minor revision could hold. The committee is deciding between minor and major, so a small, concrete list of edits is worth more than a defense.

Stay anonymous. The call wants anonymity kept until a decision. If you must break it to answer, ask the chairs first. The same goes for sharing a repository.

If a review does not engage with the paper, say it in two sentences with specifics. Do not diagnose how it was written.

## The revision package

A revised paper needs all three:

1. The paper, at most 25 pages.
2. A clear explanation of how the revision addresses the comments. Quote each one, then say what changed and where.
3. A diff of the PDFs, unless impossible. `latexdiff` on flattened sources usually works.

```bash
latexpand submitted/main.tex > old.tex
latexpand revised/main.tex > new.tex
latexdiff old.tex new.tex > diff.tex && latexmk -pdf diff.tex
```

A comment you did not follow needs a reason in the explanation. The same reviewers will usually read it.

## Failures

| Finding | Result | Fix |
|---|---|---|
| A new contribution in the response | A different paper | Delete it |
| A number with no run | A claimed result that does not exist | Take it from the ledger or leave it out |
| A major-revision paper sent by this round's revision date | Not permitted | Next round |
| No diff and no reason | The package is incomplete | Build it, or explain why it cannot be |
| Submitted elsewhere while the revision is open | Policy violation | Withdraw first, and lose the history |

## Output

```text
[OOPSLA response] response / minor revision / major revision
[Limit on the form] <quoted> · used <n>
[Decisive points] <reviewer: answer in one line>
[New numbers] <each with its run>
[Promised edits] <list>
[Package] paper <pages> of 25 · explanation yes/no · diff yes/no
```

## Reverify each cycle

- The response window and the form's limit.
- The contents of a revision and its page cap.
