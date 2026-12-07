---
name: fc-experiments
description: Use when designing or auditing the evidence in a Financial Cryptography paper: on-chain measurement, attack validation, protocol benchmarks, proofs with cost models, simulations of markets, or user data. Does not run experiments.
---

# Financial Cryptography experiments

## Match evidence to claim

| Claim | Evidence a reviewer expects | Weak substitute |
|---|---|---|
| A scheme is secure | Definition, theorem, proof or reduction under named assumptions | "We argue informally" |
| A scheme is practical | Implementation, timings, communication, on-chain cost, hardware stated | Asymptotics only |
| An attack works | Demonstration on a local fork, testnet or own accounts, with preconditions | Thought experiment |
| An attack happened | Identified transactions or records and a stated detection rule with error analysis | Anecdote |
| A mechanism behaves well | Equilibrium analysis, then simulation or data showing where assumptions break | Simulation with hand-picked agents |
| Users misunderstand something | A study with recruitment, instrument and analysis reported | Authors' intuition |

## Never test on people's money

Run attacks on a private fork, a test network, simulators or accounts you control. If a measurement must touch a live system, say what you sent, what it could have affected and why harm was excluded. The ethics page puts the burden on authors to show clear evidence of meeting ethical standards.

## On-chain measurement checklist

- Chains, block range, and the date the data was extracted.
- Node, archive service or dataset used, and how you checked completeness.
- Detection heuristic written as rules, with false positives and negatives estimated on a hand-labelled sample.
- Address clustering assumptions, and which results change if clustering is wrong.
- Price source and conversion time for any currency figure.
- Sensitivity: rerun headline numbers with the thresholds moved.

## Worked illustration

The numbers here are invented to show the form. Suppose a rule flags 4,000 sandwich-like patterns. You label a random 200 by hand and find 18 wrong, an observed precision of 91 per cent. Report the interval, not the point alone, and apply it to the total: the claim becomes "about 3,600 of the flagged patterns", with its uncertainty, not "4,000 attacks". Recall needs a separate sample drawn from unflagged traffic, which is the step most often skipped.

## Protocol benchmarks

Report machine, cores used, network latency and bandwidth emulated, number of parties, and the fault behaviour during the run. A consensus protocol measured only with no faults tells half the story. Compare with baselines run on the same setup, or say that numbers are taken from the baseline's paper and are not directly comparable.

## Economic simulations

State agent strategies, how parameters were chosen, number of runs and the spread. Show the region where your conclusion reverses. A reviewer from economics will look for the assumption that does the work; name it first.

## Proof-based papers

Give concrete parameters, not only security in the limit. If the reduction is loose, say what parameter sizes the loss implies and use them in your benchmarks.

## Human data

Where data derives from people, even anonymised, the ethics page asks you to disclose whether each author's institutional review board approved or waived the research, where applicable, and to discuss how participants and affected people were treated. Pseudonymous addresses linked to identities are personal data in practice; plan the handling before collecting.

## Output

```text
[Claims] <claim -> evidence -> gap>
[Live-system contact] none / <what, safeguards>
[Measurement validity] precision <x>, recall <x or not measured>
[Reversal conditions] <where the result stops holding>
[Ethics statement needed] disclosure / IRB / personal data
```

## Reverify each cycle

- Ethics page wording and any new data or AI rules.
