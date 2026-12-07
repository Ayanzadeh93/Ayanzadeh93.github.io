---
name: csf-artifact
description: Use when packaging a CSF verification tool, model suite or mechanisation for reviewers and for later public release, without claiming badges. Does not run an evaluation committee.
---

# CSF artifact

## What CSF 2027 states

The pages read on 2026-12-07 describe the optional supplementary upload and linked material, and no artifact evaluation, badge or availability requirement. Do not write "artifact evaluated" anywhere.

## Package by contribution

| You built | Include |
|---|---|
| A mechanised metatheory | sources, build file, correspondence table, list of assumptions |
| A static or dynamic analyser | source, small and large inputs, expected verdicts, timeout settings |
| Protocol models | model files, commands, outputs, notes on manual lemmas |
| A cryptographic proof in a proof assistant | game files, assumption list, concrete bound derivation |
| A measurement | collection code, derived data, an account of what cannot be released |

## Verdict files make claims testable

```text
examples/leak_timing.src      expected: REJECT (rule T-Branch)
examples/declassify_ok.src    expected: ACCEPT
```

A script that runs all of them and prints mismatches shows soundness behaviour better than a paragraph, though it proves nothing.

## Dual-use material

If the tool finds exploitable flaws or the models describe an attack on a live system, decide what to release and when, in line with disclosure promises made to vendors. Say in the paper what is withheld and why; the ethics section of the call asks authors to justify the balance of benefit and harm.

## Readme in this order

1. What the package supports, claim by claim.
2. Requirements.
3. A five-minute check.
4. The full run with its cost.
5. Trusted base: what you must believe for the claims to hold.
6. Licence, added at public release if anonymity forbids it now.

## Trusted base, example

"The kernel of the prover; the extraction mechanism; 214 lines of hand-written glue in `io/`; the assumption that the compiler preserves constant-time behaviour, which we did not verify."

That last clause is the kind of sentence security reviewers respect.

## Public release

After acceptance, restore names and licences, tag the version, archive it, and keep the paper's statement names stable so the correspondence table remains true.

## Output

```text
[Artifact] type <x>
[Five-minute check] works / fails
[Trusted base] <list>
[Withheld] <item and reason> / nothing
```

## Reverify each cycle

- Whether CSF adds artifact review; supplement rules.
