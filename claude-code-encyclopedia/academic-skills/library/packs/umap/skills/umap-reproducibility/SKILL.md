---
name: umap-reproducibility
description: Use when documenting a UMAP study or model so it can be repeated: protocols, instruments, preprocessing, model and prompt versions, AI-use description and shareable data. Does not publish materials.
---

# UMAP reproducibility

## What reviewers can hold you to

Rigor is one of the four review criteria named for long and short papers, with significance, originality and contribution. Research methods and reproducibility, with benchmarks and datasets, is also a listed topic. The pages read on 2026-12-07 describe no checklist or badge process.

## Two kinds of repeatability

| Model side | Study side |
|---|---|
| data version, filtering, splits | recruitment text and criteria |
| hyperparameters and search ranges | consent form |
| seeds and number of runs | task materials, interface screenshots |
| library versions | questionnaire items verbatim |
| compute used | analysis script and exclusion rules |

## The adaptation rule itself

Papers often report the model carefully and the adaptation vaguely. Write the rule so that someone could implement it:

```text
if mastery(skill) < 0.4:  show worked example, then easy item
elif mastery(skill) < 0.8: show item at predicted success 0.6 to 0.7
else: move to next skill
update: after each response; user override always wins
```

Thresholds here are made up to show the level of detail.

## AI tools in the research

The 2027 policy requires a description in the methods section when AI tools were used in research design or method, data creation or selection, experiment design, data generation or collection, coding, implementation, simulation, analysis, testing, validation, deployment, or making artifacts such as code, datasets, figures or charts. Help with writing or editing alone needs no disclosure.

The doctoral consortium call words this differently: generated material is disclosed in an Acknowledgments section, and light editing help needs no mention. Follow the call for your own track.

A methods sentence, with placeholders:

```text
We used <tool, version> to write the first version of the preprocessing
code; one author reviewed it and wrote the unit tests. <tool> also labelled
open-ended answers; two authors re-labelled a random 20% (agreement <value>).
```

## When the system calls a hosted model

Give the model identifier, settings, system prompt, what user data was sent, retention terms and the dates. Participants' data going to a third party is both a reproducibility fact and a consent question.

## Data you cannot share

Behavioural logs and profiles are often personal data. Offer a codebook, aggregate statistics, synthetic samples labelled as such, and the code. Say what approval or contract prevents more.

## A folder a reviewer can open

Use an anonymised repository such as anonymous.4open.science, which the call suggests.

```text
study/   protocol.pdf  consent.pdf  items.csv  screens/
model/   train.py  adapt.py  config.yaml  requirements.txt
analysis/ main.R  output_expected.txt
README   which file supports which table
```

## Output

```text
[Adaptation rule] implementable yes / no
[Study materials] complete / missing <list>
[AI use] in methods yes / not used
[Sharing] <what>, <what not, why>
```

## Reverify each cycle

- AI-use categories and any new checklist.
