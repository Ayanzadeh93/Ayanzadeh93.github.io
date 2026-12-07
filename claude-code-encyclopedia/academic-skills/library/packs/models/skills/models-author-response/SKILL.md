---
name: models-author-response
description: Use when answering reviewers in the MODELS 2027 response period, 19 to 21 May, which is offered only to papers that may still be accepted. Does not fabricate results.
---

# MODELS author response

## What the call says

Authors invited may optionally read the reviews and answer specific questions from the program committee that will inform the later decision. The pages read on 2026-12-07 state no word limit and no rule on new material or links. Take those from the invitation.

## Three days

| Day | Work |
|---|---|
| 19 May | Read, extract questions, split among authors |
| 20 May | Check facts, rerun small things, draft |
| 21 May | Cut, verify blinding, submit early |

AoE time helps, but confirm the closing hour shown in the system.

## Answer the questions first

They are the stated purpose. Number them as the reviewers did. Put the answer in the first sentence.

> Reviewer 2, Q1: Are orthogonal regions supported? No. The proof and the tool exclude them; the tool reports an error. We will state this beside Theorem 1 and in the introduction.

An honest "no" with its boundary is worth more than a paragraph that never says it.

## Frequent modeling questions and how to meet them

| Question | Good answer contains |
|---|---|
| Why not profile UML instead of a new language? | The constraint or concept a profile cannot express, with one example |
| How was the metamodel validated? | Who reviewed it, on which cases, what changed |
| Does it scale beyond the example? | Measured sizes already in hand, or the limiting step |
| Are the evaluation models realistic? | Source and structural figures |
| How do generated artefacts co-evolve with hand edits? | The mechanism, or that it is unsupported |

## Fragments and figures

If the response is plain text, a small rule or constraint written inline is fine:

```text
context Transition inv: self.source.region = self.target.region
```

Do not rely on a new diagram behind a link.

## Corrections

When a reviewer has misread, cite section and line, restate, and say how the text will be made clearer. When the reviewer is right, say so in one line and give the repair.

## Stay blind

Foundations remains double-anonymous. No repository under your name, no "in our lab".

## Promises

Each "we will" is a camera-ready task that must fit in 10 pages. Count the cost before promising a new section.

## Output

```text
[Response] closes 21 May
[Questions] <n>
R<x>.Q<y>: <direct answer> | evidence: <section or number> | change: <>
[Promises] <n>, estimated space <>
```

## Reverify each cycle

- Dates, eligibility, length and format.
