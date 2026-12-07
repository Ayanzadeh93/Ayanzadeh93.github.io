---
name: aistats-reproducibility
description: Use when completing the AISTATS reproducibility checklist and making theory and experiments checkable: assumptions, proofs, seeds, code, data and AI-use records. Does not certify results.
---

# AISTATS reproducibility

## The checklist in 2027

The submission rules mention a reproducibility checklist that does not count toward the page limit and sits outside the main text. The flagging FAQ clarifies its status: a missing checklist does not lead to desk rejection, because the style file had a misleading sentence, but it should be uploaded during the author response as text in an official OpenReview comment, or with the camera-ready. An update dated 23 November 2026 records the release of the checklist.

The pages read on 2026-12-07 do not reproduce its questions. Take them from the style package and the OpenReview notice, not from memory of an earlier year or another conference.

## Preparing answers

Regardless of wording, a checklist of this kind is easy when these exist:

| Area | Record |
|---|---|
| Theory | every assumption, complete proofs, where each assumption is used |
| Algorithms | pseudocode, complexity, all tuning parameters and their defaults |
| Data | source, licence, split, preprocessing, exclusions |
| Runs | seeds, number of repetitions, selection rule, hardware, time |
| Code | what is shared, how to run it, what is withheld and why |

Answer "no" truthfully where it is no, with a reason. A "yes" that the supplement does not support is the kind of mismatch that damages trust.

## Proof hygiene

- Give each lemma a self-contained statement.
- State probability events explicitly and union over them once, with the budget visible.
- Track constants that depend on dimension, horizon or number of classes.
- Cite external theorems with number and conditions, then verify the conditions in a sentence.
- Have a second author re-derive the step they find least obvious.

## Numerics that bite statisticians

Random number streams differ across library versions and between parallel workers. Seed through a single seed sequence, record package versions, and save the raw per-replication results, not only means.

```python
import numpy as np, json, sys, platform
ss = np.random.SeedSequence(20270503)
children = ss.spawn(500)            # one independent stream per replication
meta = {"python": platform.python_version(), "numpy": np.__version__, "argv": sys.argv}
json.dump(meta, open("run_meta.json", "w"))
```

## AI involvement as part of the record

The call requires disclosure of help with synthetic data, theoretical or conceptual development, mathematical claims, critical proof ingredients, proof writing, hypotheses, methodology or experiment design, implementation, translation, data cleaning, qualitative analysis and interpretation. Keep a running log while you work:

```text
date | task | tool and version | what we accepted | who verified and how
```

This log is advice; the requirement is the statement itself. Authors answer for every falsehood or fabricated citation a tool produced.

## Output

```text
[Checklist] submitted / to post in comment / due with camera-ready
[Proof gaps] <lemma: issue>
[Seeds and versions] recorded yes / no
[Raw results saved] yes / no
[AI log] complete yes / no
```

## Reverify each cycle

- Checklist questions, placement and consequences.
