---
name: eurosys-related-work
description: Use when positioning a EuroSys paper against systems from several areas, handling your own work, workshop versions, and papers under review. Does not run baselines.
---

# EuroSys related work

Use this twice: at week 14 to learn what to beat, and at week 3 to write it.

Call: https://2027.eurosys.org/cfp.html

## Organize by assumption

A list by topic ("caching", "scheduling", "learning-based") tells a reader where you searched. A list by assumption tells them why you differ.

| Family | Assumes | Pays | Breaks when | Compared here |
|---|---|---|---|---|
| <fixed partition> | load is stable | unused capacity | load moves within seconds | measured |
| <central scheduler> | one decision point keeps up | a round trip | more than <n> decisions/s | measured |
| <hardware support> | a device with <x> | money | device absent | argued |
| ours | <dropped one> | <x> | <x> | |

Fill the third and fourth columns from the papers' own limits, then check by running. Reviewers who wrote those papers are in the room.

## Look outside the area

The sixteen topics share ideas under different names. Before claiming a mechanism is new, search it under at least two: log structuring (storage, databases), epochs (memory reclamation, distributed snapshots), leases (file systems, cluster management), speculation (architecture, transactions), admission control (networks, serving). Write down the search terms and the result. It becomes the answer to "this is RCU".

## Your own work

Third person, as for any related work. Do not leave it out: omission reveals you as surely as a phrase. Do not write "in earlier work [12], the authors".

## Under review elsewhere, overlapping

If the submission relates to work currently under review, explain the differences in the paper, cite it anonymously, and email a copy to the PC chairs. All three.

```bibtex
@unpublished{anon-related,
  author = {Anonymous},
  title  = {Anonymized title of concurrent submission},
  note   = {Under review. Copy sent to the PC chairs},
  year   = {2027}
}
```

## Workshop paper first

Allowed. Upload a copy and a short explanation of the new material in the fields of the submission system. With significantly more content than the workshop paper, the **entire contribution** is evaluated and not the difference. This is generous: use it by making the explanation concrete, for example "workshop: idea and one microbenchmark; new: recovery protocol, implementation, six of seven experiments".

## Preprints

arXiv papers, technical reports, talks, and posts are not concurrent submissions. But then the submitted version "should have a substantially different title and use a different system/tool name, if applicable". Choose the review name when the repository is created. Renaming afterwards misses binaries, plots, and log lines.

## Fairness sentences

Write for each measured rival: version, date, configuration, who tuned it, and one thing it does better. The last is the sentence its authors look for.

## Output

```text
[EuroSys related] families <n> by assumption
[Searched under other names] <terms -> found>
[Under review] differences / anonymous citation / copy emailed: <done> or none
[Workshop paper] uploaded, new material stated / none
[Preprint] review title <x>, review name <x> / none
[Rivals credited with a strength] <n of n>
```

## Reverify each cycle

- Preprint wording and workshop fields.
