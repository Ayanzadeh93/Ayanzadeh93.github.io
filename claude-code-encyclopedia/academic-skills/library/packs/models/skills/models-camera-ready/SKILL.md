---
name: models-camera-ready
description: Use when preparing the accepted MODELS paper for the 26 July 2027 camera-ready: names, ORCIDs, space, DOI links, review changes. Does not interpret publisher agreements.
---

# MODELS camera-ready

## What is fixed

Camera-ready is due 26 July 2027. Proceedings are published by IEEE. The strict page limit holds: 10 pages of main text and 2 of references, with no option to buy more. IEEE requires ORCIDs; the call shows the LaTeX form using the orcidlink package after each name.

Instructions on copyright, PDF validation and registration were not on the pages read on 2026-12-07.

## Add the identity back

```text
\usepackage{orcidlink}
\hypersetup{pdfborder={0 0 0}}
...
\IEEEauthorblockN{Name \orcidlink{0000-0000-0000-0000}}
```

The numbers are a placeholder. Then add acknowledgments and funding, restore real tool and repository names, and name the industrial partner only with written permission.

If you reserved space as the call requires, nothing should spill. If it does, shorten background before evidence.

## Apply reviews and promises

Make a table of review requests and response promises with the page where each is done. For a corrected theorem or metamodel, check every figure and rule that depends on it.

## Consistency sweep

- Metamodel figure equals the released metamodel.
- Rule names match the code.
- Numbers in abstract, tables and conclusion agree.
- The artifact link is public and archival.

## Checks

```bash
F=final.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t missing"; exit 1; }; done
n=$(pdfinfo "$F" 2>/dev/null | awk '/^Pages:/{print $2}'); [ -n "$n" ] || { echo "STOP: cannot read $F"; exit 1; }
echo "pages: $n (12 at most)"
pdftotext "$F" - | grep -niE 'anonymous|0000-0000-0000-0000|blind(ed)? for review' && echo "placeholders left"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: " $1}'
```

## Verify references again

New references added during revision need the same hand check as the originals.

## Artifact and seal

If you accept the artifact invitation, note its calendar: in 2026 it ran from late June to late July, which overlaps the camera-ready weeks.

## Attendance

Budapest, 26 September to 1 October 2027. Book the presenter's travel after notification and read the registration rule when it is posted.

## Output

```text
[Camera-ready] due 26 Jul
[Authors] block and ORCIDs added
[Pages] <>/12
[Promises] <done>/<n>
[Artifact link] public DOI: <>
```

## Reverify each cycle

- Publisher instructions, registration, page limit.
