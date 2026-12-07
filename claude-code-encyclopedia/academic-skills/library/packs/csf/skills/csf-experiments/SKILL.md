---
name: csf-experiments
description: Use when choosing the evidence behind CSF claims: proofs, mechanisation, protocol analysis, case studies, tool benchmarks or measurements, and what each does not show. Does not run tools.
---

# CSF experiments

## Match evidence to the claim

| Claim | Evidence expected | Common gap |
|---|---|---|
| Property P holds for all programs of a calculus | Proof, ideally mechanised | A case skipped as "similar" that is not |
| Protocol achieves secrecy and authentication | Symbolic or computational proof | Compromise scenarios left out |
| Analysis is sound | Proof against a stated semantics | Semantics differs from the real language |
| Tool is usable at size | Benchmarks with times and failures | Only the examples that finish |
| Model captures real attacks | Replay of known attacks in the model | Cherry-picked attacks |

## Proof audit before submission

For every theorem fill a line:

```text
Thm 3 | depends on: L4, L7, Asm A1 | mechanised: no | second reader: RK, 12 Jan | weak spot: scheduler case
```

Then try to break each definition: construct a program that is obviously insecure and see whether the definition rejects it, and one obviously secure that it should accept. Put both in the paper if they teach something.

## Protocol analysis reporting

State the prover and version, the equational theory, the bound on sessions if any, which parties and keys may be compromised and when, lemmas proved, lemmas that did not terminate, and any helper annotations or oracles. A table of properties against compromise cases is far clearer than prose.

## Mechanisation hygiene

```bash
# adapt the patterns to your prover
D=proofs; [ -d "$D" ] || { echo "STOP: no $D directory"; exit 1; }
grep -rnwE 'Admitted|admit|Axiom|sorry|oops|assume' "$D" || echo "no hole keywords found"
find "$D" -type f \( -name '*.v' -o -name '*.thy' -o -name '*.lean' -o -name '*.fst' -o -name '*.spthy' -o -name '*.pv' \) | wc -l
```

Hits are not automatically wrong, but each must be explained in the paper.

## Tool evaluations

Include programs you did not write, report timeouts and unknown answers, fix machine and limits, and compare with the closest tool on inputs it accepts. Give one ablation showing which idea buys the speed.

## Computational claims

If the guarantee is cryptographic, name the assumption, the game, the adversary's resources and the loss in the reduction. A bound with an unexplained factor in the number of sessions deserves a sentence on what parameters it forces. A symbolic result should not be worded as if it covered computational attackers.

## Studies with people or live systems

The call expects authors to consider harms from doing and from publishing the research, to consult an institutional review board when there is potential for harm and one is available, to follow responsible disclosure, and it warns that board approval does not settle the committee's concerns. Failure to address ethics leads to summary rejection. Plan disclosure to vendors before the deadline, because "we will disclose" is a weak sentence in January.

## Data and results integrity

Fabricated or falsified data, experiments or results lead to desk rejection under the AI usage section. Keep logs that produce each number.

## Output

```text
[Claim -> evidence] <pairs>
[Holes] admits <n>, bounds <list>, unproved lemmas <list>
[Ethics] harms <list>, mitigations, disclosure <state>
```

## Reverify each cycle

- Ethics section and integrity wording.
