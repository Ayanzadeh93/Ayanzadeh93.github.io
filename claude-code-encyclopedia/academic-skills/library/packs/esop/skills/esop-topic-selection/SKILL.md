---
name: esop-topic-selection
description: Use when deciding whether work on programming languages and systems fits ESOP, which of three categories it is, and which round. Compares with the sister ETAPS conferences. Does not draft.
---

# ESOP topic selection

Use this before choosing a template, because the category decides the template.

Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## What ESOP is about

Specification, design, analysis, and implementation of programming languages and systems: paradigms and styles, methods and tools to specify and reason about programs and languages, foundations, implementation, concurrency and distribution, applications and emerging topics. Contributions that bridge the gap between theory and practice are particularly welcome.

Take the last sentence as a test. Write two lines:

```text
Theory side:   <statement a theorist would want to cite>
Practice side: <thing a language implementer or verifier could do on Monday>
```

A paper with one line empty can still fit. A paper with both, where **one is the reason for the other**, is what the conference was made for.

## Three categories

| | Research paper | Experience report | Fresh perspective |
|---|---|---|---|
| Brings | An advance in theory or practice | Systems and techniques developed in practice: artifacts, tools, mechanized proofs, educational systems, in academia or industry | New insight, particularly elegant: a new tutorial view of known concepts, or a fresh idea with a future |
| Must have | Soundness, originality | **Critical evaluation** of the experience | Elegance |
| Layout | LNCS, PACMPL, or TOPLAS | LNCS | LNCS |
| Pages, submission | No limit | 15 | 15 |
| Pages, final | 25 LNCS | 15 LNCS | 15 LNCS |

An experience report without a critical evaluation is a tool description. Ask what went badly, what you would undo, and what the numbers say. A mechanization report lists what the formalization forced you to change.

A fresh perspective is tested by explaining it to a colleague at a blackboard in fifteen minutes. If they say "I will teach it like that", submit.

## Which sister conference

ETAPS 2027 has four: ESOP, FoSSaCS, iFS, TACAS. The same contribution may not go to more than one.

| Core of the work | Conference |
|---|---|
| A language, its semantics, types, logic, implementation | ESOP |
| Models, automata, categories, logics as such | FoSSaCS |
| Tool or algorithm for verification, with benchmarks | TACAS |
| Software engineering and formal methods applied to it | iFS, the merger of FASE and iFM |

A program logic is ESOP's if the logic is the point, and TACAS's if the prover is. A denotational model is ESOP's if a language feature drives it, FoSSaCS's if the category does.

Outside: POPL, PLDI, OOPSLA, ICFP, ECOOP, CSL, CC, VMCAI.

## Round

Round 1 was 28 May 2026, round 2 was 15 October 2026. Both had passed when this was read. Round 1 may end in a revision, and round 2 cannot. A paper rejected in round 1 may **not** go to round 2. So a draft with a known hole belongs to round 1 only if the hole can be mended by October.

## Output

```text
[ESOP fit] research / experience / fresh perspective / elsewhere <venue>
[Theory line] <x> · [Practice line] <x> · [One causes the other] <how>
[Sister] why not FoSSaCS / TACAS / iFS: <sentence>
[Round] 1 (revisable) / 2 (final) · [Round 1 rejection] none
```

## Reverify each cycle

- Categories and the sister conferences, which changed for 2027.
