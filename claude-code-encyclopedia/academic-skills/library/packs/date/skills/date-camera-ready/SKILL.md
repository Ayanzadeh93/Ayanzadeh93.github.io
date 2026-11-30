---
name: date-camera-ready
description: Use after DATE acceptance in any form. Applies A4 geometry, strict limits, Softconf upload, title and abstract confirmation, registration per paper, and the video. Does not alter authors.
---

# DATE camera-ready

Use this with the official page, which has the five steps: https://www.date-conference.com/author-guidelines

## By form, DATE 2027

| Form | Pages | Title |
|---|---|---|
| Regular | 6 + 1 for references | |
| Extended abstract | 2 + 1 | |
| Late breaking results | 2 + 1 | keeps `Late Breaking Results: ` |
| Multi-partner project | as told | starts `Multi-Partner Project: ` |
| Focus session, hot topic | up to 6 + 1 for all papers of the session | begins `Focus Session: ` |

Due 16 December 2026 for regular papers and extended abstracts. Late breaking: 29 January 2027.

## Geometry, as stated

A4, 210 x 297 mm. 10 pt. Margins: top 19 mm, bottom 43 mm, sides 13 mm. Columns 89 mm with 6.3 mm between. **No** page numbers, **no** copyright information, **no** header or footer. No Type 3 fonts. IEEE template in conference mode.

```bash
F=final.pdf
pdfinfo "$F" | grep 'Page size' | grep -qE '595(\.[0-9]+)? x 84[12]' && echo A4 || echo "NOT A4"
pdffonts "$F" | awk 'NR>2 && /Type 3/{print "TYPE 3: "$1}'
pdftotext "$F" - | grep -nEi '©|copyright|IEEE.*20[0-9]{2}|anonymous|blind' && echo "LOOK" || echo "no notice, no review text"
pdftotext -l 1 "$F" - | head -12
```

A submission in letter size must be reflowed to A4: 18 mm more height and 6 mm less width move floats. Look at every page.

## Upload

To Softconf, the same account. You confirm title and abstract, and these, with names and order, must be exactly those in the PDF. They are printed in the program as entered. The file is checked by IEEE's PDF tool.

## Now add

Authors and affiliations. Acknowledgements and grant numbers, with the AI disclosure in IEEE's sense. First person for earlier work. Link to code. Preprint allowed now: check IEEE and EDAA copyright terms for what to write on it.

**Authors and order are those of the deadline.** A student who joined in October is thanked.

## Pay and come

One full registration at the paper author rate for **each** paper, by the same 16 December, even if a student presents: the student rate does not qualify. The conference is exclusively in person. At least one author attends the session and presents. Non-author presenters are not allowed. Without this the paper is removed from the published proceedings, despite payment.

## Video

One pre-recorded presentation per accepted paper by 22 January 2027, says the camera-ready page. The call's table marks a short pitch video as optional. Make it.

## Output

```text
[DATE camera-ready] form <x> · due <date>
[Geometry] A4, margins, 10 pt, no numbers, headers, copyright, Type 3
[PDF tool] passed · [Title, abstract, names] equal to Softconf
[Changes] list <n>, headline updated
[Authors] unchanged · [AI] per IEEE
[Registered] <author> at author rate, paper <id>, <date>
[Video] uploaded <date> · [Presenter] <author>, visa <state>
```

## Reverify each cycle

- Each number above. They are specific to the year's page.
