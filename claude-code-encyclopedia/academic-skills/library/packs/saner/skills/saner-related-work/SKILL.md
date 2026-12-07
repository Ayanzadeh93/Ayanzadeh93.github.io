---
name: saner-related-work
description: Use when positioning a SANER paper in analysis, reverse engineering and evolution literature, including follow-ups to your own work under its anonymity rules. Does not retrieve papers.
---

# SANER related work

## The long memory of this field

The series grew out of reverse engineering and software maintenance and reengineering conferences, WCRE and CSMR, which preceded the SANER name. Ideas about clone detection, slicing, design recovery, architecture reconstruction and program transformation are often decades old. Search the older series names, or you will present as new something a reviewer helped build.

## Where to look

| Need | Sources |
|---|---|
| Analysis and transformation | SANER, WCRE, CSMR, SCAM, PLDI-adjacent tool papers |
| Evolution and mining | ICSME, MSR, EMSE, TSE |
| Comprehension | ICPC and human factors studies |
| AI-based variants | ICSE, FSE, ASE, and recent preprints |

This is advice on search, not a requirement.

## Compare the information, not the technology

Organise by what is recovered. For architecture recovery: dependency clustering, lexical clustering, history-based coupling, and model-assisted labelling. Then say which of these your work competes with and which it can combine with.

## Positioning criterion

The call scores originality by how clearly the contribution is explained against the state of the art. Give the nearest approach its own two or three sentences with the exact difference.

## Citing yourself

Third person is the rule: "the work of Li et al." rather than "our work". SANER's instructions also allow something many venues do not. When the submission is an obvious follow-up and third person would still reveal you, you may anonymise the reference itself, listing it as anonymous and omitted for double-blind review. The condition is that the paper must stand on its own without that reference being read.

| Situation | Choice |
|---|---|
| Distant earlier work | Cite normally, third person |
| Direct extension, method well known | Third person, if believable |
| Direct extension, obviously yours | Anonymised entry, and restate everything needed |

If you use the anonymised entry, include a compact summary of the earlier method with enough detail to judge the new part, and state the delta in numbers where you can.

## Your own preprint

The preprint guidelines say the submitted manuscript must not reference, cite or link to a non-anonymised version of itself.

## Agentic and LLM work

Preprints move fast. Fix a search date, state it, and cite concurrent work as concurrent. Avoid citing a leaderboard without saying when you read it.

## Check every entry

Open each reference. A wrong author list or a paper that does not exist damages trust in the whole submission.

## Output

```text
[Recovered information] <category>
[Nearest approach] <> ; difference <>
[Own work] third person <n> / anonymised <n> (self-contained: yes)
[Old-series search] WCRE, CSMR, ICSM done: yes / no
```

## Reverify each cycle

- Self-citation allowance and preprint rules.
