---
name: icsme-camera-ready
description: Use when preparing an accepted ICSME paper for the 25 June 2027 camera-ready deadline: de-anonymise, apply promised changes, IEEE copyright, DOI links, registration. Does not give legal advice.
---

# ICSME camera-ready

## What the call says

Authors of accepted research papers complete an electronic IEEE copyright form and receive camera-ready instructions. The camera-ready date is 25 June 2027. At least one author registers by the early registration date and presents. The detailed instructions, including whether extra pages may be bought and how the PDF is validated, were not on the pages read on 2026-12-07.

## De-anonymising checklist

- Author names, affiliations, order, and ORCIDs if asked.
- Acknowledgments and funding.
- First-person restored where it reads better for your own earlier work.
- Real repository and tool names replacing anonymous links.
- Industrial partner named only with their written agreement.
- Decide on the title: you may want to align it with the preprint. Check whether the instructions permit a title change before doing it.
- AI use disclosure kept and updated, in the place the instructions give.

## Promises ledger

Take the response and the reviews and make one list.

| Promise | Source | Done | Where |
|---|---|---|---|
| Clarify rename tracking | response R1.Q1 | | Section 3 |
| Add per-project figure | response R3.Q2 | | Section 5 |

Early accepts have no response, but their review suggestions deserve the same ledger.

## Links that will outlive the conference

Replace the anonymous link with a DOI. For the Open Research Object badge the artifact page asks for the persistent link in the camera-ready, using the all-versions DOI. Open the link from a private browser window to confirm it is public.

## Checks

```bash
F=camera.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing"; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F"; exit 1; }
pdftotext "$F" - | grep -niE 'anonymous|anonym[a-z]*\.4open|omitted for (review|submission)|XXXX' && echo "anonymity leftovers"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
pdfinfo "$F" | grep -E '^(Pages|Page size)'
```

IEEE conferences often require a PDF check tool; follow the instructions you receive.

## Output

```text
[Camera-ready] due 25 Jun
[Promises] <done>/<total>
[Identity restored] yes
[DOI] <>
[Copyright form] filed / pending
[Registration] <author, date>
```

## Reverify each cycle

- Instructions, page limit, copyright and archiving terms, registration date.
