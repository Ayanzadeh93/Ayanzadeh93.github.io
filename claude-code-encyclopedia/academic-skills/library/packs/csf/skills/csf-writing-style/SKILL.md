---
name: csf-writing-style
description: Use when writing or revising CSF prose so that the threat model, definitions, theorems, assumptions and limits are precise and the paper reads without its appendix. Does not check proofs.
---

# CSF writing style

## The paper must stand alone

Committee members are not required to read appendices, so the call asks that the paper be intelligible without them. Treat the 12 pages as the whole argument and the appendix as the audit trail.

## Order that works for foundations

1. A small program, protocol or policy where intuition fails.
2. What an adequate definition should say about it, in words.
3. The model: system, adversary capabilities, observations.
4. The definition.
5. The main theorem and why it is the right one.
6. The technique, with the one hard idea explained.
7. Application or case study.
8. What the model leaves out.

## Write the adversary as a list

| Question | Say |
|---|---|
| What can it do? | Read, write, schedule, corrupt, query |
| What does it see? | Outputs, timing, traces, memory |
| What does it know? | Code, policy, distributions |
| What bounds it? | Polynomial time, number of sessions, no physical access |

Reviewers hunt for the capability you forgot. Naming what you exclude, and why, costs three lines and saves a rejection argument.

## Theorems readers can use

State each with its hypotheses inline or by named reference, never "under the usual conditions". Follow with a plain sentence: "So a well-typed program leaks nothing through its public outputs, though termination may still reveal one bit." If a hypothesis is strong, say who can satisfy it.

## Proof presentation in the body

Give the invariant or simulation relation and the one case that needed a new idea. Send routine cases to the appendix, and say which cases are there.

## Mechanised results

Say exactly what is machine-checked, in which tool, and what is assumed: axioms, admitted lemmas, unverified extraction, a hand-written correspondence between model and code. "Fully verified" invites the question and usually loses.

## Claims to soften or support

- "Secure" alone: secure for which property against whom.
- "First": say first of what exactly, or drop it.
- "Practical": give size and time.
- "Sound and complete": with respect to which semantics.

## Line numbers

Review copies carry line numbers. When co-authors comment by line, freeze the build they comment on, since numbers shift.

## Output

```text
[Example first] yes / no
[Adversary list] complete / missing <capability, knowledge>
[Theorems] each with hypotheses and plain reading: <n of n>
[Appendix dependence] none / <passage that needs moving in>
```

## Reverify each cycle

- Template, line number requirement, appendix statement.
