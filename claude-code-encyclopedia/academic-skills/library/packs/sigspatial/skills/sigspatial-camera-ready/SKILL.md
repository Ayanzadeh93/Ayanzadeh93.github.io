---
name: sigspatial-camera-ready
description: Use after SIGSPATIAL acceptance. Follows the published steps on template, page limits by type, letter size, fonts, rights, and separate registrations. Does not add experiments beyond reviews.
---

# SIGSPATIAL camera-ready

Use this with the year's own page. The 2026 steps: https://sigspatial2026.sigspatial.org/camera-ready.html

## Limits by type (2026)

| Type | Pages |
|---|---|
| Full research, industrial, applications | 10, references unlimited, appendix up to 2 after them |
| Short, demo, tutorial, vision, PhD workshop | 4 with references |
| Student research, graduate | 4 with references |
| Student research undergraduate, TSAS poster | 2 with references |
| Short reduced to poster, on request | 3 |

## Steps, as given

1. Address reviewers' comments.
2. Latest ACM template, `sample-sigconf`. It had been updated in June 2026.
3. CCS concepts and keywords on page 1.
4. Page limit.
5. **No page numbers.**
6. PDF.
7. **US letter**, not A4.
8. All fonts embedded.
9. Rights form, then the copyright block from ACM's mail with your own DOI. If the first author hears nothing within two weeks of notification, write to the proceedings chairs.
10. Upload to your track on EasyChair as proceedings author, by 1 September 2026.
11. Register.

```bash
F=final.pdf
pdfinfo "$F" | grep 'Page size' | grep -q '612 x 792' && echo "US letter" || echo "NOT US LETTER"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
pdftotext -l 1 "$F" - | grep -nE 'CCS|Keywords' || echo "CCS OR KEYWORDS MISSING"
pdftotext -l 1 "$F" - | grep -nE '\[(Experiment|Applications)\]' && echo "REMOVE SUFFIX"
pdftotext "$F" - | grep -nE '10\.1145/(1122445|XXXX|nnn)' && echo "TEMPLATE DOI STILL PRESENT"
```

## Text

Remove the title suffix: it is not part of the final copy. Keep authors and order. Keep the AI statement. Mark the appendix as an appendix, after references. Data attribution must match the owner's required words.

## Maps for the library

Vector where possible, text at least 7 points, colours tested, alternative text that says what the map shows and not "a map". Crop to what is discussed. Permission for basemaps and imagery.

## Registration and fees

Each paper has its own paid author registration. One author attends and presents, or it does not appear. In 2026 the article fee was $250 when a named author is an ACM or SIG member and $350 otherwise, unless an author's institution is in ACM Open. Full and short papers are eligible for the fee and 3-page posters are not. SIGSPATIAL handled hardship waivers through a form. Rates for 2027 differ: read that year's page.

The research call speaks of at least one affiliated author and the camera-ready page of the corresponding author. To be safe, make an author with coverage the corresponding author.

## Output

```text
[SIGSPATIAL camera-ready] type <x>, pages <n of limit>
[Suffix] removed · [Page numbers] none · [Size] letter · [Fonts] embedded
[CCS, keywords, copyright block, DOI] ok
[Reviews addressed] log <n items>
[Maps] attribution, permission, alt text
[Registration] own, by <author>; presenter <name>
[Fee] ACM Open via corresponding author / $<x> / waiver / poster
```

## Reverify each cycle

- Limits, date, fee, and registration rules on both pages.
