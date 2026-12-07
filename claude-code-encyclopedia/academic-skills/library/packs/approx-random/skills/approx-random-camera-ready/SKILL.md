---
name: approx-random-camera-ready
description: Use when preparing an accepted APPROX or RANDOM paper for LIPIcs by the July camera-ready date: converting from the submission layout, de-anonymising, full version, AI disclosure. Does not state a final page limit, which was not found.
---

# APPROX/RANDOM camera-ready

## Timeline

In 2026: notification 25 June, camera-ready 12 July, conference 19 to 21 August. Proceedings appear online in LIPIcs, open access, with authors keeping their rights.

Source: https://randomconference.com/random-2026-home/random-2026-proceedings/

The conference pages read do not give the camera-ready page limit, template options or copyright steps; the RANDOM author instruction pages for 2025 and 2026 said "Coming Soon!". Rely on the chairs' message, and ask them if it has not arrived within a few days.

## The conversion is real work

You submitted a letter-size, one-column paper with 11-point or larger type. LIPIcs is a different class with its own page shape. Expect:

| Item | What breaks |
|---|---|
| Theorem environments | Your custom definitions clash with the class |
| Wide displays and tables | Overfull lines |
| `\paragraph` use | Different spacing and style |
| Bibliography style | Entries need cleaning |
| Length | The same text occupies a different number of pages |

Start the port in the first week.

```bash
grep -nE '\\newtheorem|\\usepackage\{(geometry|fullpage|times|amsthm)\}' *.tex && echo "review these against lipics-v2021" || echo "no obvious preamble clashes"
latexmk -pdf main.tex >build.log 2>&1 || echo "BUILD FAILED, see build.log"
grep -c 'Overfull' main.log
```

## Restore identity

Authors, affiliations, ORCID identifiers, funding, acknowledgements. Rephrase third-person self-citations only if it improves clarity. Check that every author approves the order.

## Metadata

LIPIcs asks for classification codes, keywords, running heads, related version and supplementary material. Put the full version in the related version field.

## The full version

The call expects it online by the conference date. Make theorem numbers match, or include a table of correspondence. Post it on arXiv or ECCC and keep one canonical place.

## AI disclosure

Under the Dagstuhl statement, substantive generative AI use is disclosed in a suitable section such as the acknowledgments or before the references, with type, purpose and human review. Language polishing of a minor kind is exempt. AI cannot be an author.

Source: https://drops.dagstuhl.de/docs/gen-ai

## Changes after review

Fix errors and clarity. Do not insert new unreviewed results into the published version without telling the chairs; the full version is the place for extensions, marked as such.

## Logistics at the same time

Register, book travel, and check the attendance policy: one author presents in person, with an exception only for unavoidable visa problems.

## Output

```text
[Camera-ready] due <date>, limit <from chairs or unknown>
[Port to LIPIcs] <done / open issues>
[Full version] <link, numbering ok>
[Disclosure] <present / not needed>
[Presenter] <registered>
```

## Reverify each cycle

- Chairs' instructions, author instruction pages, dates.
