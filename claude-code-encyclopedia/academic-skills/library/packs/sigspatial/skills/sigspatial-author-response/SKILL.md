---
name: sigspatial-author-response
description: Use when asked to answer SIGSPATIAL reviews. The research call has no rebuttal, so this prepares a change log, a chair message, or a journal cover letter. Does not contact reviewers.
---

# SIGSPATIAL author response

The 2026 research call has abstract, paper, notification, and camera-ready. It mentions no rebuttal or response: https://sigspatial2026.sigspatial.org/research-submission.html

Look at your year's call and at EasyChair before relying on this. If a response was added, its instructions replace this file.

## Accepted: the change log

Camera-ready step 1 in 2026 was to address reviewers' comments. Nobody may check, and somebody may. Keep a page:

```text
R1.3 "grid size": added Table 4 at 250 m and 1 km; ranking unchanged except for method C.
R2.1 "kriging baseline": added to Table 2; our gain on sparse rural stations falls to 4%.
R2.4 "privacy": trip ends removed in Figure 6; new paragraph in Section 6.
Not done R3.2 "third city": no licence; limitation stated in Section 7.
```

Your own facts, this shape. Unfavourable ones included. Send it to the chairs only if they ask.

A change that alters a main claim needs a message to the track chairs first.

## Message to the chairs

Reasons to write: an error you found, a conflict, a plagiarism concern, a review of some other paper, a question on short or poster status, a presenter who cannot get a visa. Form: paper number, track, two sentences, one question. No argument on scores. Because review is single-blind, your name is known: keep the tone you would want quoted.

Do not write to committee members or to the reviewer you believe you recognize.

## Rejected: the cover letter later

For a journal such as TSAS, a letter may summarize changes since an earlier rejected version, if the journal asks. List differences and new evidence, do not attach reviews without permission, and do not name the reviewers you suspect.

## The spatial appendix you wish you had

Half of the answers authors wish to give are the same in this field. Put them in the next version now:

1. The shuffle test as an experiment.
2. The range of autocorrelation and the block size.
3. The naive baseline.
4. A second place, and a second grid.
5. The error in metres.
6. Where it fails, on a map.

## Output

```text
[SIGSPATIAL response] phase exists: no / yes, checked <page, date>
[Change log] items <n>, done <n>, not done <n with reason>
[Chair message] none / <reason, two sentences>
[Claim changed] no / chairs informed <date>
[Next version] shuffle, range, naive, second place, metres, failure map: <done or open>
```

## Reverify each cycle

- Whether a rebuttal or conditional acceptance was introduced.
