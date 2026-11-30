---
name: fast-related-work
description: Use when writing FAST related work and the disclosures around it: workshop versions, arXiv, rapid resubmission. Compares designs by where the cost goes. Does not run systems.
---

# FAST related work

Use this for citing and disclosing.

Call: https://www.usenix.org/conference/fast27/call-for-papers

## Conservation of cost

Storage designs move cost between time, space, device wear, memory, recovery, and complexity. Compare by destination:

| Design | Saves | Moves it to | Visible when |
|---|---|---|---|
| Log structure | Random writes | Cleaning | Full, skewed |
| Key-value separation | Compaction | Space, range scans | Deletes, small values |
| Erasure coding | Space | Reconstruction traffic | Failures, small updates |
| Learned index | Memory | Retraining | Distribution shift |
| Yours | | | |

If two rows have the same three cells as yours, the sentence separating you from them is the contribution. If your "moves it to" is empty, you have not found it yet.

## Where to search

FAST, OSDI, SOSP, ATC, EuroSys, ASPLOS, SIGMOD, VLDB, HotStorage, MSST, SYSTOR, TOS. Also patents by device makers, kernel mailing lists, file system documentation, and engineering blogs with production numbers. Many mechanisms existed in the 1990s for another reason. Cite the oldest, and say which assumption changed.

Read the last proceedings' short and deployed papers. They are in the same table of contents without a label: prefixes are removed in print.

## Disclosures the call asks for

| What | Where |
|---|---|
| Prior workshop paper that this extends | Anonymized copy as supplemental material, same text as published |
| arXiv, technical report, talk | Link and authors in the form's field, visible only to chairs |
| Submitted elsewhere and not accepted, last submission within 6 months | Summary in the form, about 500 words at most, anonymized. Reviewers see it after finishing their reviews |
| Also under review elsewhere | Not allowed |
| NDA attached | Not considered |

The resubmission note helps: a reviewer who saw the old version learns what improved. Write it as point, change, place. Not as argument.

## Fairness to rivals

Same device, same state of aging, same memory budget. Their current release with their recommended settings. If you disable a feature of theirs for comparability, show the result with it too. Ask their authors through the chairs if unsure, when anonymity prevents direct contact.

## Own work

Third party. Never "removed for blind review". If the workshop paper's title is nearly the same, reviewers will find it. The anonymized copy in the supplement is the sanctioned way.

## Output

```text
[FAST related] rows <n>, our "moves it to" <x>
[Separating sentence] <x>
[Oldest ancestor] <work, assumption changed>
[Disclosures] workshop copy <ok>, arXiv field <ok>, resubmission note <words>/500
[Rivals] release, settings, state equal: <n of n>
[Own work] third party
```

## Reverify each cycle

- The 6-month window, word limit, and workshop paper rule.
