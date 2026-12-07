---
name: models-topic-selection
description: Use when deciding whether work is a MODELS contribution, and between its Foundations and Practice tracks or another venue. Tests what the model does in the result. Does not draft the paper.
---

# MODELS topic selection

MODELS covers model-based software and systems engineering. The 2027 edition meets in Budapest from 26 September to 1 October and marks thirty conferences. Its home page invites discussion of how modeling can raise trustworthiness in the agentic AI era.

Call: https://conf.researchr.org/track/models-2027/models-2027-research-papers

## Remove the model and see what breaks

A paper belongs here when a model, a modeling language, a metamodel or a transformation does work that the contribution cannot do without. Try this: delete every diagram and every mention of a metamodel. If the claim survives unchanged, the paper is about something else.

| Contribution | Verdict |
|---|---|
| A semantics for a state machine variant with a conformance result | Core |
| An incremental transformation engine that scales to large models | Core |
| An LLM that produces class diagrams from text, with a quality analysis against a metamodel | Core, if the analysis is about models |
| A digital twin architecture where models drive monitoring and adaptation | Fits when the model is the engineered object |
| A neural network described with one UML figure | Out |
| A DSL for one company with usage data and lessons | Practice Track candidate |

The topic list on the call includes language and transformation semantics, low-code and digital twins, generative and re-engineering approaches, systems engineering at scale, AI for modeling and modeling for AI, human and organisational factors, tools and language workbenches, multi-modeling, quality assurance of models and transformations, collaborative modeling, language evolution, education and empirical studies.

## Foundations or Practice

| | Foundations | Practice |
|---|---|---|
| Core | Significant, original, unpublished research results | Application of model-based engineering in industry, public sector or open source |
| Judged on | Originality, soundness, relevance, significance, strength of validation, presentation, related work | Primarily the potential impact of the findings |
| Validation | Formal proofs, rigorous demonstrations or empirical evaluation | Efficacy report, ideally against alternatives, and new lessons |
| Anonymity | Double | Single |

For Practice, the application itself need not be new, but the lessons must be. A negative result is allowed if causes are discussed thoroughly and, ideally, a way forward is offered.

## Warning signs for each

Foundations: a metamodel is presented as the contribution with no argument that it is right, usable or better than an existing one.

Practice: the text reads as a product description. A reviewer asks what another organisation would do differently after reading it.

## Other homes

Judgment, not rule. SoSyM takes long mature versions. SLE suits language engineering where parsing, type systems or language implementation dominate. FASE and formal methods venues suit semantics where the modeling context is thin. RE suits goal and requirements models whose point is the requirements process. The 2027 home page lists co-located events including EDTConf, SAM and VARIABILITY, each with its own call.

## Two borderline cases

**Verification of smart contracts via model checking.** Needs a modeling lesson: the abstraction from contract to model, its fidelity, and what the language should offer. Otherwise a verification venue.

**A study of why a team abandoned code generation.** Welcome in Practice as a negative result if the causes are traced and generalised with care.

## Output

```text
[MODELS fit] Foundations / Practice / satellite / elsewhere
[Role of the model] <what it does that nothing else would>
[Claim] <one sentence>
[Validation type] proof / demonstration / empirical / field
```

## Reverify each cycle

- Tracks, criteria, topic list, co-located events.
