---
name: oopsla-topic-selection
description: Use when deciding whether a paper belongs at OOPSLA rather than PLDI, POPL, ICFP, ECOOP, or ICSE, and in which of the two rounds. Tests the PL angle, including for LLM papers. Does not audit the PDF or write a response.
---

# OOPSLA topic selection

Use this before a draft exists. Do not count pages, write the response, or package the artifact here.

Open the current call before treating these notes as final: https://2027.splashcon.org/track/splashoopsla2027

## The claim test

Write the contribution as "we change X so that people who build programs can Y," where X is a programming system, language, or environment. OOPSLA 2027 takes practical and theoretical work on any stage of development, from requirements to maintenance. Breadth is not the question. The programming-languages content is.

Then answer the four criteria the call names, one sentence each: novelty, importance, evidence, clarity. The call accepts proofs, implemented systems, experiments, statistical analyses, user studies, case studies, and anecdotes as evidence. Pick the kind your claim needs. If one sentence stays empty, the paper is not ready for either round.

## The LLM test

The 2027 call does not exclude papers on LLMs. The FAQ's question is whether the paper advances programming languages: a construct, a semantics, a type system, an analysis, a compilation technique, a formal guarantee, or a principled evaluation that changes PL practice. A model used as a black box, a prompt recipe, or an application score with no PL insight can be desk-rejected as out of scope. Delete the model's name from the abstract. If nothing about languages is left, move the paper.

## Where it goes instead

| The paper is mostly about | Send it to | Why OOPSLA is the wrong desk |
|---|---|---|
| A programming system, tool, analysis, or language with evidence that it works | OOPSLA | Stay |
| A compiler or runtime technique whose claim is an implementation result | PLDI | Both fit. Choose by the deadline you can meet with complete evidence |
| A semantics or a metatheorem with no system | POPL | OOPSLA takes theory, but the question should be about building programs |
| Functional programming as the idea, not the host language | ICFP | Its reviewers start from that literature |
| How developers or projects behave, with no language or tool idea | ICSE, FSE, or MSR | The PL angle is missing |
| Finding bugs, where the subject is the test method | ISSTA or ICST | The program is the subject, not the language |
| An object-oriented or module-system idea still looking for evidence | ECOOP | Confirm its current call first |

## Which round

There are two rounds. The same paper cannot use both: a Round 1 rejection, desk rejections included, may not be resubmitted in Round 2 of the same year, and the chairs decide what counts as substantially similar. A Round 2 rejection may go to Round 1 of the next year. So Round 1 is not a trial. Papers rejected from OOPSLA 2026 are welcome in 2027.

| Finding | Result | Fix |
|---|---|---|
| No PL angle in the claim | Desk reject as out of scope is possible | Rewrite the claim or move |
| Half-finished work sent to Round 1 for feedback | Rejected, and locked out of Round 2 | Wait for Round 2 |
| Clearly below the bar to both first reviewers | Rejected with two reviews and no response | Get an outside read before upload |
| An author already on five submissions this round | Desk reject, starting with the most recent | Count every author's papers before choosing the round |
| A third paper with no senior author for the same person | Desk reject | The limit is two per round |

## Output

```text
[OOPSLA topic] submit R1 / submit R2 / move
[Claim] <one sentence>
[PL angle] <construct, semantics, types, analysis, compilation, guarantee, evaluation>
[Evidence kind] <from the call's list>
[Author counts] <name: papers this round, of which without a senior author>
[Better venue] <name or "OOPSLA">
```

## Reverify each cycle

- The scope paragraph and the LLM question in the FAQ.
- Both submission dates and the no-resubmission rule.
- The per-author limits and the definition of a senior author.
