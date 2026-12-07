---
name: models-writing-style
description: Use when writing a MODELS paper: running example, readable metamodel figures, precise semantics, rules a reader can apply by hand. Does not check page format.
---

# MODELS writing style

## The example is the spine

Pick one system a reader understands at once, such as a turnstile, an elevator or a library loan, or better a reduced version of your real domain. Introduce it before the approach, apply each step of the approach to it, and return to it in the discussion with the case that is hard.

## Figures of models

Models are your data and the figures are where reviewers slow down.

- Show only classes and associations the text discusses; say that it is an excerpt.
- Keep multiplicities and role names legible at column width.
- Use one notation consistently, and name it: UML class diagram, Ecore, SysML, or your own, with a legend.
- Do not use colour as the only carrier of meaning, such as added versus removed elements.
- Never paste a screenshot of the editor with its grid and palette.

## Concrete and abstract syntax

For a new language, show an instance in concrete syntax first, then the abstract syntax, then well-formedness constraints. Readers who see the metamodel first must imagine what users would write.

## Semantics that can be used

State the semantic domain, then the mapping. A rule should let a reader compute the next state of the example by hand. For a transformation, give source fragment, rule, target fragment side by side, then state what is preserved.

```text
Source:  State s with entry action a
Rule:    State2Class
Target:  class named s with method onEntry() calling a
Holds:   every source state has exactly one class (traceable by trace link)
```

## Claims in modeling words

| Vague | Testable |
|---|---|
| Our approach raises abstraction | Users state the policy in 12 lines instead of the 140 generated ones, on the case study |
| The transformation is correct | It preserves reachability for models without orthogonal regions, proved in Section 5 |
| The tool is scalable | Incremental update stays under one second up to 100k elements on the stated machine |

The numbers are illustrations.

## The novelty sentence

The Foundations call requires submissions to say clearly and explicitly what is new compared with prior work. Write it as its own paragraph beginning with the closest approach by name, not as a bullet list of features.

## Page plan

| Part | Pages |
|---|---|
| Introduction and example | 1.5 |
| Background | 0.75 |
| Approach | 3.25 |
| Evaluation or proofs | 2.5 |
| Related work | 1 |
| Discussion, threats, conclusion | 1 |

Appendices count within the 10 pages. Long rule sets go to the artifact.

## For Practice papers

Open with the organisation's problem and constraints, then what was modeled and what was not. The call asks for a concise account of approaches and tools, so spend the space on what happened and what you learned. Name the parts that failed.

## Output

```text
[Example] <system> appears in sections <>
[Figures] excerpt labelled, legible, legend: yes / fix
[Semantics] reader can execute a rule: yes / no
[Novelty paragraph] names <closest work>
[Budget] <total>/10
```

## Reverify each cycle

- Criteria wording, appendix and page rule.
