---
name: aamas-reproducibility
description: Use when making AAMAS results repeatable by a reviewer or later reader: environments, seeds, interaction logs, model versions, proofs, and disclosure of AI assistance in method design. Does not package the release.
---

# AAMAS reproducibility

## Where reproducibility counts

Reproducibility is one of the criteria listed on the 2027 call, next to originality, soundness, clarity and relevance. The pages read on 2026-12-07 do not state a separate checklist or a badge scheme, so the paper and optional supplement carry the whole load.

## What agent work needs recorded

| Item | Why a rerun fails without it |
|---|---|
| Environment name, version and any patch | small physics or reward edits change results |
| Order of agent updates and tie-breaking | sequential and simultaneous updates differ |
| Communication model: latency, loss, bandwidth | coordination results depend on it |
| Seeds for environment, policy and opponent sampling | each is a separate source of variation |
| Opponent or partner pool, with checkpoints | the measure is defined by who you play |
| Population size at training and at test | often different and often unstated |
| Hardware, wall time, parallelism | asynchrony changes behaviour |

## In the paper, in half a page

Give the environment, the main hyperparameters, the number of seeds, the compute used and where code will be. Long tables go to the supplement, but a reader should be able to judge the setup without opening it.

## Language model agents

Record the exact model identifiers, temperature and other sampling settings, system and role prompts, tool definitions, memory contents rule, retry logic, and the date range of hosted calls. Save every transcript. Hosted models change, so the saved transcripts may be the only fixed object; ship a replay script that recomputes your tables from them.

## The AI assistance disclosure

This is a rule, not a courtesy. If an assistive tool helped create hypotheses or methodology, including experimental design, the paper or supplement has to give the prompt, the tool and its version. The Q&A covers the awkward cases: if you did not keep exact prompts or versions, say that, give the tool or model family, the purpose and the affected parts, and never reconstruct a prompt from memory. For long conversations, report the history you have and say what is missing.

A disclosure that works, with invented particulars:

```text
Experimental design assistance. We used <tool>, version <v>, to propose
candidate opponent types for Section 6. The retained prompts are in the
supplement, file ai_use.txt. Two exploratory sessions were not saved.
All designs were chosen and checked by the authors.
```

## Proofs

State every assumption in the theorem, including rationality, common knowledge, tie-breaking and finiteness. If a full proof lives in the supplement, put the idea and the step where the assumption is used in the body. The instructions advise against moving most proofs out.

## Output

```text
[Rerun status] one cell reproduced yes / no
[Unrecorded] <items from the table>
[AI disclosure] needed yes / no, placed <where>
[Transcripts] saved yes / no, replay script yes / no
[Proof assumptions] complete yes / no
```

## Reverify each cycle

- Disclosure wording and whether a checklist has been added.
