---
name: icpc-reproducibility
description: Use when preparing an ICPC study or tool so others can rerun it: data availability under the open science policy, pinned environments, model outputs and anonymized human data. Does not host files.
---

# ICPC reproducibility

## The stated policy

The research track says sharing data is not mandatory for submission or acceptance, but sharing is the default and not sharing needs a reason. At submission authors are asked to give the committee the data, through supplementary upload or an anonymous repository with access instructions in the paper, or to explain in the paper why that is impossible or undesirable; and to say whether they intend to publish the data on acceptance. Verifiability is also a review criterion.

## The paragraph to write

Pick one and make it true.

**Shared.** "An anonymized package with tasks, response data, analysis scripts and a readme is available at <anonymous link>. We will deposit it publicly on acceptance."

**Partly shared.** "Task material and scripts are in the package. Interview transcripts are withheld because participants could be identified from project details; the codebook with frequencies is included."

**Not shared.** "The source code belongs to a company and the agreement forbids release. We include the questionnaire, the extraction scripts and synthetic input that exercises them."

"Available on request" matches none of these.

## What a comprehension package holds

| Item | Why a reader needs it |
|---|---|
| Exact snippets and their origin | Results depend on the code shown |
| Task and question wording, answer key | Scoring is where studies differ |
| Presentation setup: font, highlighting, IDE | Affects reading |
| Raw responses, one row per participant and task | Allows reanalysis |
| Exclusion list with reasons | Shows what was dropped |
| Analysis script producing every table | Closes the loop |
| Consent text | Shows what sharing was permitted |

## De-identifying people

Replace ids, bin age and experience if the sample is small, remove timestamps that reveal sessions, and read free text line by line for employer or project names. Share only what consent covers.

## Model based work

Save raw outputs, not only scores. Log model identifier, access date, parameters and full prompts. Hosted models change, so the saved outputs are what makes the analysis repeatable; say so.

## Pin the environment

```bash
python3 -m pip freeze > requirements.lock
python3 --version > runtime.txt
git rev-parse HEAD > commit.txt   # delete before anonymous upload if history identifies you
```

For mined corpora, record repository list, commit hashes and the query date.

## Output

```text
[Data statement] shared / partial / withheld: <reason>
[Access instructions in paper] yes / no
[Public on acceptance] yes / no / undecided
[Package] snippets, questions, data, script, consent: <present>
[Clean run] passed / failed at <step>
```

## Reverify each cycle

- The open science paragraph and whether sharing stays optional.
