---
name: icpc-camera-ready
description: Use when preparing the accepted ICPC paper: extra page, de-anonymizing, disclosure, data release, ORCID, registration and publication date. Does not sign rights forms.
---

# ICPC camera-ready

## Date and room

Final versions are due 28 January 2027 for Research, ERA and Tool Demonstration, and 29 January 2027 for RENE, all as shown on the dates page. Accepted research papers are allowed one extra page of main text, so 11 pages of main text. The research page allows no purchase of extra pages. The pages read on 2026-12-07 do not state that RENE, ERA or tool papers get an extra page, so keep them at their submission limits unless the instructions sent with notification say otherwise.

## Wait for the instructions

The calls say accepted authors receive further instructions. Copyright or rights forms, PDF validation and the upload site come from there; the pages read do not name them.

## Spend the extra page well

In order: answer the reviewers' factual questions; add the control or breakdown they asked for if you have the data; widen threats; restore an example you cut. New claims do not belong.

## De-anonymize

| Item | Action |
|---|---|
| Author block | Names, affiliations, ORCID ready |
| Third person self-citations | Restore natural voice where it helps |
| Anonymous links | Replace with the permanent public location |
| Acknowledgements | Funding, participants thanked without identifying them |
| AI disclosure | Tool, sections, extent |
| Preprint | You may now align its title; follow the publisher's posting terms |

## Human data release check

Before the public link goes live, re-read consent. Anonymity toward reviewers and anonymity of participants are different things: restoring author names often reveals the company or course where participants were recruited. Coarsen the data if that makes individuals guessable.

## Final sweep

```bash
F=camera.pdf
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext missing"; exit 1; }
pdftotext "$F" - >/dev/null 2>&1 || { echo "STOP: cannot read $F"; exit 1; }
pdftotext "$F" - | grep -niE 'anonymous|anonymi[sz]ed for review|4open|XXXX|TODO|\[\?\]' || echo "no review leftovers"
pdftotext "$F" - | grep -oE 'https?://[^ )]+' | sort -u
```

The word "anonymized" may rightly describe your data; read each hit. Open every printed link while signed out.

## Registration

At least one author must register, attend and present in person; the research, RENE and tool pages say this, and ERA specifies a full registration. Remote delivery is mentioned only as an exception when travel is impossible, for example for health or visa reasons.

## Early publication

Proceedings may be online up to two weeks before 25 April. File patents and tell your press office accordingly.

## Special issue

A subset of accepted research papers will be invited to extend for a thematic special issue of Empirical Software Engineering. Keep the material you cut.

## Output

```text
[Camera-ready] due <date> · main pages <n> (limit <n>)
[Names, ORCID, funding] done
[Links] permanent, tested
[AI disclosure] present / not needed
[Presenter] <name>, registered: yes / no
```

## Reverify each cycle

- Due date, extra page, upload instructions, registration type.
