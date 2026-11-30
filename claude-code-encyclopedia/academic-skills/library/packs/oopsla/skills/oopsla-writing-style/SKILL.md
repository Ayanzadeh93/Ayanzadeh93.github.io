---
name: oopsla-writing-style
description: Use when revising sentences for an OOPSLA reviewer. Puts the language problem, the idea, and a running example on the first two pages. Does not count pages or strip the author block.
---

# OOPSLA writing style

Use this on prose. Do not check the page cap or remove identity here.

The criteria come from the call: https://2027.splashcon.org/track/splashoopsla2027

## What the reviewer has to find

Reviewers are asked about novelty, importance, evidence, and clarity. Make each findable without search.

1. First paragraph: a concrete program that goes wrong, or that cannot be written, or that is too slow. Show it, do not describe the area.
2. By the end of page 1: the idea in one sentence that names what changes in the language, the analysis, or the system.
3. By the end of page 2: the example again, now working because of the idea.
4. Contributions as claims that can be checked. "We implement X" is not a claim. "X proves 41 of 50 benchmarks that Y rejects" is, if the log says so.

The example should carry the paper. Introduce each formal rule by the line of the example that needs it. A grammar that appears before any program is a page the reviewer reads twice.

## Formal and empirical parts

State what is proved, about which calculus, and how the implementation differs from it. A soundness theorem for a core language does not cover the features the tool supports and the calculus lacks. Say so in one sentence rather than letting a reviewer find it.

Use one name per concept, and one symbol. acmart's single column holds wide rules and long code lines. Do not shrink a figure below the body text to save a line.

## Sentences to rewrite

| Finding | Result | Fix |
|---|---|---|
| "To the best of our knowledge" in place of a comparison | Novelty is unsupported | Name the closest work and the difference |
| A citation you have not opened | The call runs automated checks on references, and one that does not exist is grounds for desk rejection | Open every entry, check title, year, and authors |
| A result written before the run | A claimed result that does not exist is grounds for desk rejection | Cut it, or mark it as future work |
| "Our previous work showed" | The review copy identifies you | "Smith showed," if you are Smith |
| Evidence pushed to an appendix | Reviewers need not read it | Move the number that carries the claim into the body |

Follow the ACM authorship policy on generative AI. The call points to it and adds the two desk-reject grounds above.

## Output

```text
[OOPSLA prose] <section>
[Problem program on page 1] yes/no
[Idea sentence] <quoted>
[Claims without evidence in the body] <list>
[Unopened references] <list>
[Edits] <before and after, smallest first>
```

## Reverify each cycle

- The review criteria in the FAQ.
- The generative AI paragraph and the linked ACM policy.
