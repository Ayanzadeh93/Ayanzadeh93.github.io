---
name: cade-author-response
description: Use when writing the CADE rebuttal in late April: settle correctness questions first, quote definitions, give counterexample analysis, promise bounded edits. Does not rewrite the paper.
---

# CADE author response

The call places the rebuttal period at 26 to 30 April 2027 and says authors will have the option to respond. The home page timeline shows 30 April. Length limits were not stated on either page: read the EasyChair instructions when reviews arrive.

## Order

1. Correctness. Each alleged counterexample gets a worked answer: apply your rules to their clauses and show where it stops or why it is excluded by a stated hypothesis.
2. Misunderstandings of scope: quote the definition and its number.
3. Comparisons: state the guarantee difference. Add a run only if you can describe its setup fully.
4. Edits promised.

## Example

> R2 asks whether the set {p(a), not p(x) or p(f(x)), not p(f(f(a)))} escapes the ordering restriction. It does not: with the ordering of Def. 3, the second clause's maximal literal is p(f(x)), and two superposition steps from p(a) derive the empty clause.

Redo any such example with your own definitions. An error here is worse than silence.

## If the reviewer is right

Say so, give the corrected statement exactly as it will appear, and say which results depend on it.

## Tone

Short declaratives. No "obviously".

## Structure

```
Summary of the two substantive questions.
Q1 (R2): answer, with the derivation.
Q2 (R1, R3): answer, with definition numbers.
Corrections we will make: list.
```

## Disagreement

If a reviewer's claim contradicts a published theorem you rely on, cite theorem number and source. Do not restate their error back at length.

## Output

```text
[Rebuttal] correctness <n answered>, scope <n>, edits <list>
[Changed statements] <exact new text or none>
[Checked by] <second author>
```

## Before sending

A co-author who did not draft it re-derives every example and checks each quoted number against the PDF as submitted, not the working copy, which may have moved.

## Reverify each cycle

- Window and limits.
