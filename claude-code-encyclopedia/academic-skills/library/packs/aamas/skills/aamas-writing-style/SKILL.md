---
name: aamas-writing-style
description: Use when drafting or tightening AAMAS prose: agent and environment definitions up front, the interaction protocol, solution concept, and claims scoped to the opponents and populations tested. Does not check format.
---

# AAMAS writing style

## Make the multiagent setting unmistakable

A reviewer from another corner of AAMAS should be able to answer five questions by the end of page two:

1. Who are the agents, and how many?
2. What does each one observe and control?
3. What does each one want: shared reward, private utility, a norm, a goal formula?
4. How do they interact: turns, simultaneous moves, messages, a market, shared physical space?
5. What counts as success, and for whom?

A boxed model definition works well. Papers lose reviewers when these facts are spread across the method section.

## Name the solution concept or the property

"The agents learn good behaviour" cannot be reviewed. Say Nash, correlated or subgame perfect equilibrium; social welfare; regret; incentive compatibility; envy-freeness; norm compliance rate; makespan; satisfaction of a strategy logic formula. If you report team reward only, say that individual incentives are out of scope and why that is acceptable in your setting.

## Words that cause trouble here

| Word in the draft | Reviewer asks | Write instead |
|---|---|---|
| emergent | emergent relative to what baseline? | the measured behaviour and the condition under which it appears |
| cooperative | by assumption or by outcome? | shared reward by construction, or cooperation rate in a mixed-motive game |
| scalable | up to how many agents? | runtime and memory at the largest population tried |
| robust | against whom? | the held-out opponents, failures or noise levels |
| autonomous | which decisions are not hand-fed? | the decisions the agent makes without the script |
| agent | is a single prompt call an agent? | the loop, state and actions that make it one |

## Eight pages of structure

| Part | Pages, roughly | Job |
|---|---|---|
| Introduction with running example | 1.25 | problem, gap, claim, three contributions at most |
| Related work | 0.75 | positioning inside agent research |
| Model | 1.0 | the five answers above |
| Method or results | 2.25 | algorithm, theorem statements, key proof idea |
| Evaluation | 2.25 | questions, setup, figures, honest limits |
| Conclusion | 0.4 | what changed and what remains |

These shares are advice. A pure theory paper moves evaluation space to proofs, and then every proof that a reader needs must be inside the 8 pages, because supplementary reading is optional for reviewers.

## If a tool touched the text

The instructions allow assistive tools for polishing and formatting. Where they shaped hypotheses, method or experiment design, you must report the prompt, tool and version in the paper or supplement. Fabricated citations are named as a reason Area Chairs may desk reject, so check every reference by hand. AI-generated images are allowed only when generative AI is the topic and the images are evidence of the output.

## Output

```text
[Setting test] agents / observations / objectives / protocol / success: <missing ones>
[Concept] <solution concept or property>
[Overclaims] <sentence> -> <narrower sentence>
[Page budget] <part: pages>
```

## Reverify each cycle

- The assistive technology rule, which is new enough to move.
