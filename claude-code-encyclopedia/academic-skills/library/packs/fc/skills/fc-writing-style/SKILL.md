---
name: fc-writing-style
description: Use when drafting or revising the prose of a Financial Cryptography paper for a mixed audience of cryptographers, systems researchers and economists, in LNCS layout. Gives structure and wording tests. Does not check compliance.
---

# Financial Cryptography writing style

## Three kinds of reader

An FC reviewer may be a cryptographer assigned to an economics-flavoured paper, or the reverse. The program committee for FC27 mixed universities with firms and foundations working on deployed ledgers. Write so that each can verify their own part and follow the rest.

## The first page

Cover these in order, each in a few sentences:

1. The system or market, named concretely.
2. The property that matters and who relies on it.
3. What goes wrong today, with one small scenario.
4. What you show: the construction, attack, measurement or equilibrium.
5. The strength of the evidence: theorem under stated assumptions, measurement over a stated window, implementation with stated cost.
6. What you do not show.

Point 6 saves papers. A reader who finds an unstated limit assumes you did not see it.

## Define the adversary where it is used

State capabilities, budget and knowledge in one block: can the adversary reorder transactions, bribe validators, run many identities, observe the network, corrupt parties adaptively? Economic papers need the same block for agents: what they know, what they maximise, whether they can collude.

| Vague | Checkable |
|---|---|
| "a rational attacker" | "a proposer who maximises one-slot revenue and cannot censor beyond its own slot" |
| "the protocol is secure" | "no PPT adversary corrupting fewer than one third of stake can make two honest parties confirm conflicting blocks" |
| "fees are low" | "median fee of the measured calls, in gas, with the date range" |
| "widely used" | "number of contracts or users counted, by what method" |

## Money amounts

Dollar figures date quickly and invite doubt. Give the native unit, the conversion source and date, and say whether a figure is realised loss, extractable value under your model, or an upper bound. Never let those three share one word.

## LNCS space

The limit is in LNCS pages, which are small. Fifteen of them hold less than the double-column formats many security authors are used to. Plan roughly: introduction two pages, model one to two, core four to five, evaluation four, related work one, conclusion and ethics under one. These are suggestions, not rules.

Do not change fonts, margins or spacing of the class. The call says submissions in other formats will be rejected.

## Appendices carry detail, not argument

Committee members are not required to read appendices, so the paper must be intelligible without them. A theorem whose only proof idea sits in Appendix C reads as an unsupported claim. Put the idea, the hard step and the reduction target in the body.

## A rewrite example

Before: "We propose a novel, efficient and secure solution to front-running."

After: "We give an ordering rule under which a proposer gains nothing from inserting its own transaction before a swap it has seen, provided swaps are encrypted until the order is fixed. The cost is one extra round and, in our prototype, a stated increase in block latency."

## Output

```text
[FC prose review]
[First page] system / property / failure / result / evidence / limit: which are missing
[Adversary or agent model] stated at <section> / missing
[Terms to define] <list>
[Appendix dependence] <claims that cannot be followed from the body>
[Top three rewrites] <before -> after>
```

## Reverify each cycle

- Format requirement, appendix reading rule, page limits.
