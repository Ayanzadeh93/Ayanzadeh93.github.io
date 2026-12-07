---
name: cade-related-work
description: Use when positioning a CADE contribution against calculi, procedures and systems going back decades, naming the exact fragment and guarantee each has. Does not prove anything.
---

# CADE related work

Automated deduction has a long memory and reviewers who built the earlier systems.

## Compare by guarantee

For each close work record: logic and fragment, sound, refutationally complete, terminating on what, proof or model output, implemented where.

| Work | Fragment | Complete | Terminates | Implementation |
|---|---|---|---|---|

Your difference should be a cell in this table.

## Where to look

CADE and IJCAR proceedings, the Journal of Automated Reasoning, LPAR, TABLEAUX, FroCoS, ITP, FSCD and its predecessors RTA and TLCA, and the Handbook of Automated Reasoning for classical results. System descriptions and competition reports describe heuristics that papers omit.

## Folklore

If experts "know" a result but nobody wrote it, say that and give your precise version. If a thesis or workshop paper has it, cite that.

## Systems

Name versions and configurations. A comparison with "Vampire" or "Z3" means nothing without them.

## Prior versions of your work

A submission must be unpublished and not under review elsewhere. State how it extends a workshop paper or preprint of yours.

## References

They do not count toward the limit. The LIPIcs AI statement lists generating references and citations as a use that is not permitted. Check each entry against the source.

## Naming drift

The same idea appears as a redundancy criterion in one community, a simplification in another, and a rewriting strategy in a third. Search each vocabulary. SAT inprocessing, first-order redundancy and theory-solver propagation often meet.

## Mechanised precedents

Search the proof libraries of the major assistants for formal versions of the metatheory you rely on. Citing a mechanised completeness proof can shorten your own argument and pleases a correctness-minded reviewer.

## What not to say

"To the best of our knowledge we are the first" invites a counterexample from 1980. Say what you do and which closest works do not do it.

## Output

```text
[Difference] <cell in table>
[Closest three] <refs and gap>
[Own earlier versions] <what is new>
[References verified] <n of n>
```

## A worked paragraph

"Superposition with theory instantiation handles the arithmetic literals by calling a solver on ground instances [a]; it loses completeness when instances are not found. Hierarchic superposition keeps completeness under sufficient completeness of the clause set [b], which our inputs do not satisfy. We give a restriction under which neither assumption is needed." The letters stand for your references and the claim for yours.

## Reverify each cycle

- Dual submission wording.
