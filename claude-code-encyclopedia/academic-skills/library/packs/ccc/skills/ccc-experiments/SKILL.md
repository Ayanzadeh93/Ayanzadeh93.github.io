---
name: ccc-experiments
description: Use when testing complexity claims before submission: small cases, randomized refutation, quantifier games, formal checks, and cross-reading. Evidence of correctness rather than plots. Does not prove.
---

# CCC experiments

Use this against your own theorem.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## Correctness is the experiment

Submissions should include proofs of **all central claims**. The authors certify that they have verified all details. So the empirical part of a complexity paper is the attempt to refute.

## Attack list

| Attack | On | Finds |
|---|---|---|
| Smallest n | Each lemma | Off by one, empty cases, wrong base |
| Extreme parameters | ε to 0 or 1, d = 1, k = n | Hidden constants |
| Trivial objects | Constant function, identity, empty graph | Missing hypothesis |
| Random search by computer | Finite lemmas | Counterexamples in an hour |
| Quantifier game | Statement | Order errors: play prover against a colleague |
| Too strong | Lemma | Derive something known false from it |
| Relativize | Argument | If it relativizes and proves a nonrelativizing result, an error |
| Known special case | Theorem | Does it give the classical bound? |
| Substitute back | Parameters | The final bound, recomputed by another person |

"Too strong" and "relativize" are the best two. Do them on the day when the proof is found.

## Cross-reading

Each section is presented by an author who did not write it, without notes. Where they say "and then clearly", stop. Record the questions. This also satisfies the certification honestly.

## Computation

If a lemma is about finite objects, write code: enumerate, SAT, LP, random. State in the paper what was checked by computer and give the program. If a claim **depends** on computation, the code is part of the proof: independent second implementation, exact arithmetic, certificate.

Formalization of a delicate lemma is valuable and rarely necessary. Say what was formalized and what is linked by hand.

## AI assistance

Permitted for ideas and writing. A proof suggested by a tool is a claim by a stranger: verify each step, look for circularity, for a cited theorem that does not exist, for a lemma that is true in a weaker form. Those authors who certify must be able to answer questions about it without the tool. Log it for the statement.

## Reviewers' tools

Reviewers may use AI assistance to check proofs, references, consistency. Expect literal-minded objections: undefined symbols, inconsistent notation between sections, a lemma used with a wrong parameter. Remove those before they are found by running such a check yourself if you wish, and log it.

## Numbers

Plots are unusual. For fine-grained or concrete bounds a table of values for small n can convince. Say how computed.

## Output

```text
[CCC attacks] lemmas <n>, attacked <n>: broken <n, repaired>
[Too strong] tried on <list> · [Relativizes] <yes/no, consistent>
[Cross-read] sections <n of n>, "clearly" stopped <n>
[Computer] checked <x>, depends <no / yes: certificate>
[AI-suggested steps] <n>, verified by <who>
[Final bound recomputed by] <person>
```

## Reverify each cycle

- What authors certify.
