---
name: models-experiments
description: Use when validating a MODELS contribution: formal proofs, case studies, scalability benchmarks on models, studies with modelers, and LLM-based generation. Does not run the evaluation.
---

# MODELS experiments

## What counts

The Foundations call names three kinds of validation: formal proofs, rigorous demonstrations such as rigorous case studies or simulations, and empirical evaluations such as controlled experiments or surveys. Practice papers should report efficacy, ideally against alternatives.

## Pick by claim

| Claim | Validation | Minimum a reviewer expects |
|---|---|---|
| Correctness of a transformation or analysis | Proof | Assumptions listed, matches the implemented subset |
| Expressiveness of a language | Demonstration | Cases not chosen to flatter, with what could not be expressed |
| Performance or scalability | Benchmark | Model sizes, shapes, hardware, repetitions |
| Easier for modelers | Controlled experiment | Task, participants, baseline notation or tool |
| Works in a company | Case study | Context, duration, what was measured, what was not |

## Where evaluation models come from

Toy models are the usual weakness. Options, in rough order of strength: models from an industrial partner; models mined from public repositories with filtering described; models from published case studies; generated models. For generated ones, say which structural properties the generator controls and why they resemble real use. A chain of 100,000 elements and a dense graph of 100,000 elements stress an engine very differently.

## Benchmarking a model tool

- Warm up the virtual machine and separate load time from operation time.
- Report distribution over repeated runs, not a single number.
- Grow size until something breaks and report where.
- Compare with the strongest available tool, configured as its authors recommend.
- For incremental techniques, vary the size of the change as well as the model.

## Generated models from language models

Judging a generated class diagram is not string matching. Define element matching rules before looking at outputs, handle synonyms and alternative designs, and have two modelers rate a sample. Report syntactic validity, conformance to the metamodel and semantic adequacy separately; a model can load and still be wrong. Record model version, prompts, settings, repetitions and the date. Check whether the exercise descriptions you use are public textbook examples the model may have seen.

## Studies with modelers

State prior modeling experience, training given, task duration, and what a correct solution is. Counterbalance order. If students participate, restrict the claim or argue the task does not need experience.

## Proofs

State exactly which language fragment is covered. If the tool supports constructs the proof excludes, say so next to the theorem and show how the tool behaves for them. Mechanised proofs belong in the artifact; the 2027 call lists proofs among artifacts.

## Threats

Typical ones here: the author wrote the evaluation models; the metamodel was adjusted to the cases; only one modeling platform; matching criteria for generated models are subjective. Address each with something you did.

## Output

```text
[Claim -> validation] <claim>: <type>
[Models] n=<>, source <>, size range <>
[Baseline] <tool or notation>
[Not covered] <constructs or sizes>
[Missing before submit] <>
```

## Reverify each cycle

- Validation wording on the call.
