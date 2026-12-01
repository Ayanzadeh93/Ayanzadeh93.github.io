---
name: ches-camera-ready
description: Use after TCHES acceptance or a minor revision: shepherd, extra page, names, binding author list, AI disclosure, publication-ready typesetting, presence in Cancún. Does not add science.
---

# CHES camera-ready

Use this until 14 April 2027 (issue 3) or 14 July 2027 (issue 4).

Submission page: https://ches.iacr.org/2027/papersubmission.php

## Two roads

**Accept**: final version, reviewers' feedback taken into account. Length may grow for author information, affiliations, acknowledgements, funding, metadata. Not for new scientific content.

**Minor revision**: shepherd verifies the list by the date of the editors. The same extra for metadata, and **one** page for the comments. More needs approval. After the shepherd's approval: camera-ready.

In both cases increases in length are at the discretion of the Editors-in-Chief.

## Author list

As entered at submission. Changes not allowed in principle. Any exception: motivated request, evaluated by the editors.

## Restore

Names, ORCID, affiliations, funding, thanks (vendor's security team, if they agree). Links to code and traces. Names of laboratories and of special chips. Disclosure timeline: reported, answered, patched, advisory numbers. Own work in first person.

## Typesetting is yours

No copy-editing or production service. Publication-ready with high-quality typesetting and clean, standardized references. Plan a full day:

```bash
F=final.pdf; T=final.tex; for t in pdftotext pdffonts pdfinfo; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" && test -s "$T" || { echo "STOP: $F or $T not found"; exit 1; }
grep -nE 'documentclass.*submission' "$T" && echo "REMOVE submission mode"
pdftotext "$F" - | grep -nEi 'anonymous|omitted for|TODO|XXX|\?\?' || echo "no placeholder"
pdffonts "$F" | awk 'NR>2 && ($(NF-4)!="yes" || /Type 3/){print "font: "$0}'
grep -nE 'includegraphics.*\.(png|jpg)' "$T" | head -5 && echo "LOOK: resolution of bitmaps, vector where possible"
pdftotext "$F" - | grep -nEi 'generative|language model|ChatGPT|Copilot' | head -3 || true
grep -nE 'Overfull' final.log 2>/dev/null | wc -l | sed 's/^ */overfull boxes: /'
```

Photographs of boards: labels removed or permitted. Plots: units, number of traces, device in the caption.

## Title

"SoK: " stays. "Long Paper:" was for submission: ask if it stays.

## Keep

AI disclosure per policy. Negative statements. The worst device. Wording after review: "no evidence with N traces".

## Open access

Gold open access, no fee is mentioned on the pages read. Published by Ruhr University Bochum in TCHES. Artifact deadline a week after camera-ready: 21 April, 21 July.

## Presence

One author presents in person at CHES, 6 to 9 September 2027, Cancún.

## Output

```text
[CHES final] issue <n>, due <date> · road accept / minor (shepherd ok <date>)
[Length] metadata <n>, extra page used <y/n>
[Authors] as submitted · [Disclosure timeline] <x>
[Typesetting] fonts, overfull <n>, vector figures, references standardized
[AI disclosure] kept · [Artifact] by <date>
[Presenter] <who>, visa <x>
```

## Reverify each cycle

- Class for final versions and length discretion.
