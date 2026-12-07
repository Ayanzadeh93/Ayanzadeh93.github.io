---
name: ismb-author-response
description: Use when preparing the ISMB major revision and response letter due 18 March 2027, or handling conditions on an accepted paper. Does not fabricate new results.
---

# ISMB author response

## What is asked

Papers needing major changes may submit a revised draft with letters of response to the reviewers that outline the main changes and may argue against reviewer points. Notification is 2 March and the revision is due 18 March at 23:59 anywhere on Earth, with no extensions. That is sixteen days.

The pages read do not state a length limit or format for the letter, or whether changes should be highlighted. Follow the decision message. The nine page limit of the paper should be assumed to stand unless that message says otherwise.

## Day-by-day

| Days | Work |
|---|---|
| 1 | Everyone reads all reviews; list each comment with an id |
| 2 | Decide new analyses; start the slowest immediately |
| 3 to 9 | Run, check, draft replies as results arrive |
| 10 to 12 | Revise the paper, cutting to make room |
| 13 | One outside reader checks letter against paper |
| 14 to 15 | Update repository, tag, upload |

## Letter layout

```text
Summary of main changes (5 lines)

Reviewer 1
 1.1 <short quote or paraphrase>
     Response: <answer, evidence>
     Change: Section 3.2, Table 2, page 5
 1.2 ...
```

Each reply ends with where the change is. A reply with no location should say why nothing changed.

## Handling the usual requests

**"Compare with tool X."** Run it at a released version under the same conditions. If it cannot run on your data, show the attempt and compare on data it supports.

**"Evaluate on independent data."** Pick the dataset before seeing your result on it and say how it was chosen.

**"Is this biologically meaningful?"** Add an analysis with a stated null, for example enrichment against a matched background set.

**"The code does not run."** Treat as urgent. Reproduce the failure, fix, tag, and say which commit.

**"The writing is unclear."** Rewrite the passage and quote the new sentence in the letter.

## Disagreeing

Allowed by the call. Give the reason and evidence, once, without heat. "We respectfully disagree: random splits answer the use case of annotating variants of known families, which we now state in Section 4; family-held-out results are added for the other use case."

## Honesty with new results

If the requested analysis weakens your claim, report it and narrow the claim. An area chair who sees an unreported negative in the repository will remember.

## Writing the replies yourself

ISCB's policy bars drafting paper sections with language models, and the revision is part of the paper. Keep the same discipline for the letter; use tools to find inconsistencies, not to write.

## Conditional acceptance with minor changes

No full second round, but the area chair reads the final version. Send a short list of what changed and where, even if not demanded.

## Output

```text
[Comments] <n> · new analyses <n>
[Done] <ids> · [Disagreed] <ids>
[Paper] <pages>/9 · repository tag <x>
[Letter] every item has a location yes/no
```

## Reverify each cycle

- Revision window and any letter instructions in the decision email.
