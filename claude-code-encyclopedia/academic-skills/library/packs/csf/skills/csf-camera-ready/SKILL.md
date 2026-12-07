---
name: csf-camera-ready
description: Use when preparing the final CSF paper after acceptance or shepherding: de-anonymizing, acknowledgments, appendices and finding the publisher instructions. Does not submit rights forms.
---

# CSF camera-ready

## What is and is not published yet

Proceedings are published by IEEE Computer Society Press and are to be available at the symposium. The pages read on 2026-12-07 give no camera-ready date, final page limit, copyright route or PDF check for CSF 2027. Wait for the acceptance e-mail and follow it. The registration page on the 2027 site still shows text about a 2026 federated event, so do not take fees or dates from it.

## A sensible planning assumption

Major revisions are to be prepared as if camera-ready, in 16 pages containing everything. That suggests the shape of a final paper, but it is not a stated camera-ready rule for first-round accepts, whose 12 counted pages may sit with long appendices. Ask early if your total exceeds 16.

## Prepare while waiting

| Task | Detail |
|---|---|
| Authors | names, affiliations, order agreed |
| Line numbers | remove the `lineno` lines |
| Self-citations | rephrase where third person now reads oddly |
| Acknowledgments | funding statements; AI disclosure kept |
| Artifact links | anonymous links replaced by archived release |
| Appendices | decide: in the paper, or a cited technical report |
| Disclosure | vendor timeline closed and stated accurately |

## Shepherding

Agree the list of changes and a date. Send a diff rather than a fresh PDF:

```bash
command -v latexdiff >/dev/null 2>&1 || { echo "STOP: latexdiff not installed"; exit 1; }
latexdiff submitted.tex final.tex > diff.tex && echo "compile diff.tex"
```

## Theorem numbering

Moving material renumbers statements. If your mechanisation cites paper numbers, update the correspondence table and tag the release after the final build.

## Final text check

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext final.pdf - >/dev/null 2>&1 || { echo "STOP: cannot read final.pdf"; exit 1; }
pdftotext final.pdf - | grep -niE 'anonym|omitted for|blinded|TODO|\[\?\]'
```

Read each hit: "anonymity" may be your research topic.

## Attendance

At least one coauthor of each accepted paper must attend and present; visa difficulty may be handled as an exception, case by case. Begin the Japanese visa process early if you need one. The visa page on the 2027 site still describes entry to Portugal for the 2026 event, so use official Japanese consular information and ask the organisers about invitation letters.

## Output

```text
[Final] due <from e-mail / unknown>
[Pages] <n> of <limit or unconfirmed>
[Removed] line numbers, anonymity text
[Presenter] <name>, visa <state>
```

## Reverify each cycle

- Camera-ready instructions, page limit, registration terms.
