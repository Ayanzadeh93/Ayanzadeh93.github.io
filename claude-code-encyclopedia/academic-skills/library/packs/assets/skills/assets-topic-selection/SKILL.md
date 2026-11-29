---
name: assets-topic-selection
description: Use when deciding whether a paper belongs at ASSETS or should go to CHI accessibility, W4A, or TACCESS. Tests that the claim is about computing for people with disabilities or older adults, and that disabled people are part of the evidence or the absence is stated.
---

# ASSETS topic selection

Use this before a draft exists. Do not audit the PDF or write the rebuttal here.

Call: https://assets26.sigaccess.org/call_for_papers.html

ASSETS is the SIGACCESS conference on computing for people with disabilities and older adults. A contribution can be a system, a study, a method, or a social argument. It can be primarily technical. It still has to name who it is for.

## The claim test

Write one sentence: "this changes X for Y." Y is a specific group of people, not "users" and not "the disabled." If Y is missing, it is not an ASSETS paper yet.

If disabled people were not involved, the paper can still be submitted only if it says they were not involved. Do not imply a community result from a simulation or from people pretending.

## Where it goes instead

| The paper is mostly about | Send it to | Why ASSETS is the wrong desk |
|---|---|---|
| Accessibility at a general HCI venue, with a broader audience than SIGACCESS | CHI, accessibility subcommittee | CHI is larger and not only disability research. Use `chi-access` if you stay at CHI. |
| A web audit, WCAG criteria, or an authoring tool for the web | W4A | The claim is the web, not a general access system. |
| A long archival study that will not fit a conference cycle | TACCESS | TACCESS is the journal. |
| A vision or NLP benchmark that mentions disability in the introduction | CVPR, ACL, or a rewrite that makes access the claim | A dataset of people is not an access contribution by itself. |
| A cure, a diagnosis, or a medical outcome | A clinical venue | ASSETS does not review treatments. |

## Failure table

| Finding | Result | Fix |
|---|---|---|
| No named group of people in the claim | Reviewers have no ASSETS question | Name who it is for, or move venues |
| "We speak for the community" from a proxy study | The claim is larger than the evidence | Narrow the claim. Use `study-ethics` |
| The same paper planned for ASSETS and CHI in one review window | Dual submission if both are under review | Pick one. Confirm both calls |
| A demo with no argument | Posters exist for work in progress | Read the poster track before using the technical-paper track |

## Output

```text
[ASSETS topic] submit / move
[Claim] <one sentence with the people named>
[Involvement] participants / imagined users, stated as such
[Better venue] ASSETS or <other>
```

## Reverify each cycle

- The current tracks: technical papers, short papers, posters, experience reports.
- Whether experience reports are anonymous. Older ASSETS templates were not anonymous for that track.
- CHI and W4A deadlines if the fallback is one of those.
