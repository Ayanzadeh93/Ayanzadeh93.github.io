---
name: stacs-camera-ready
description: Use when preparing an accepted STACS paper for LIPIcs: non-anonymous version, reviewer changes, metadata, license, full-version link and AI disclosure. Gives a production checklist. Does not set the final page limit, which the organisers announce.
---

# STACS camera-ready

## What is published about it

The accepted papers page says proceedings appear in LIPIcs, which is open access and leaves rights with authors. With their submission, authors consent to sign a licence authorising the PC chairs to organise electronic publication. The camera-ready must follow the LIPIcs guidelines and take reviewer comments into account. More information is given after notification.

For 2027 notification is 22 December 2026 and the final version date was still TBA. The pages read do not state the camera-ready page limit, so wait for the chairs' message and do not assume it equals 15.

Sources: https://events.gwdg.de/event/1460/page/471-accepted-papers · https://submission.dagstuhl.de/documentation/authors

## First week after acceptance

- Save reviews and rebuttal to the repository.
- Turn each reviewer comment into a task: fix, answer in text, or decline with a reason.
- Register for a Dagstuhl submission account if invited.
- Download the current LIPIcs template and diff your preamble against it.

## De-anonymising

| Restore | Check |
|---|---|
| Authors, affiliations, ORCID | Order agreed by all |
| Funding and acknowledgements | Grant wording as the funder requires |
| Self-citations | May stay third person; make them accurate |
| Repository links | Replace anonymous mirrors with archived ones |
| Related version field | Point to the arXiv full version |

Remove the `anonymous` class option and check that nothing else was hidden by it.

## LIPIcs metadata

The class asks for ACM 2012 subject classification, keywords, author running heads, a title running head and optional related version and supplementary material fields. Fill each. Placeholder category codes are a common reason production returns a file.

## Fitting changes in

Reviewer requests add text. Make room in this order: remove duplicated motivation, shorten preliminaries, move a routine proof to the full version. Do not shrink spacing or fonts.

## Appendix and full version

Do not assume the appendix of the submission is published. Put the complete proofs in a public full version, post it, and cite it from the camera-ready with a stable identifier. Check that theorem numbers in the camera-ready match the full version, or give a correspondence.

## AI disclosure

Keep the disclosure the STACS call asked for in the submission. The Dagstuhl statement wants substantive generative AI use disclosed in a suitable section, such as the acknowledgments or before the references, including type and purpose and the extent of human review. Minor grammar fixes need no disclosure under that statement.

## Output

```text
[Final] due <date or TBA> limit <from chairs>
[Review changes] <done/total>
[Metadata] subjclass, keywords, related version: filled
[Full version] <link, numbering matches>
[AI disclosure] present / not applicable
```

## Reverify each cycle

- Chairs' camera-ready message: date, length, upload route.
- Current LIPIcs template version.
