---
name: stacs-writing-style
description: Use when writing or revising STACS prose: the title page abstract, an introduction accessible to non-specialists, theorem statements, technical overview and the 15-page body. Gives structure and rewrites. Does not check formatting or novelty.
---

# STACS writing style

## What the call asks the text to do

The 2027 call describes the body: a succinct statement of the issues and their motivation, a summary of the main results, a brief explanation of their significance that non-specialists can follow, then a rigorous derivation. Treat those four items as the order of the first pages.

Call: https://events.gwdg.de/event/1460/page/476-submissions

## The title page stands alone

In a STACS submission the first page holds only the title and the abstract. A reviewer sees it as a unit, and so does anyone bidding on papers. Write the abstract to answer: what object, what question, what result, with what method. Avoid citations and undefined notation.

**Weak** (invented): "We study the complexity of several problems on temporal graphs and obtain new results."

**Better** (invented): "A temporal graph keeps its vertices while edges appear and vanish over time. We ask how hard it is to find a path that respects time and visits k marked vertices. We give a 2^k poly(n) randomized algorithm and show that no 2^o(k) poly(n) algorithm exists under the Exponential Time Hypothesis, even on lifetime three."

The second version names model, question, upper bound, lower bound and the conditional assumption.

## Page two onwards

| Part | Rough share of 15 pages | Purpose |
|---|---|---|
| Question and motivation | 1 | Why a theorist outside the niche should care |
| Results, as numbered informal theorems | 1 | What is now true |
| Related work against those statements | 1 | What was true before |
| Technical overview | 2 to 3 | The idea, with its obstacle |
| Preliminaries | 1 | Only what the body uses |
| Proofs | the rest | Rigorous derivation |

These shares are advice, not a rule of the venue.

## Theorem statements

- Put every hypothesis inside the statement or in a named definition cited there.
- Say whether the algorithm is deterministic, Las Vegas or Monte Carlo, and with what failure probability.
- Name the machine model for running times, for example word RAM with word size logarithmic in input size.
- For lower bounds, name the assumption in the statement itself.
- For automata and logic results, state the input encoding: unary or binary counters change complexity classes.

## The overview is where acceptance is decided

A strong overview says what the obvious approach is, shows a small instance where it fails, then gives the one idea that fixes it. Reviewers who skim the proofs rely on this to believe the result. A list of lemma names is not an overview.

## Moving proofs out

Omitted proofs go to the appendix, which the PC reads at its discretion. So the body must still convince without it. For each moved proof, leave one or two sentences in the body saying why the statement holds, and mark the statement with a pointer. The call allows and encourages an anonymized full version as the appendix, which means the appendix can simply restate and prove everything in order, saving reviewers from jumping around.

## Output

```text
[Abstract] object / question / result / method: <present or missing>
[Theorems] hypotheses complete: yes/no (<which>)
[Overview] obstacle shown: yes/no
[Body pages] <n> of 15
[Rewrite first] <section, reason>
```

## Reverify each cycle

- The description of expected content in the call.
- Whether the title page rule is unchanged.
