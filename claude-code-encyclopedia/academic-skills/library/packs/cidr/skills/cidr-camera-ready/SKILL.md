---
name: cidr-camera-ready
description: Use after CIDR acceptance to prepare an unlimited-length final version with the required CC-BY notice and check claims that age. Covers registration and presenter selection. Does not add unrelated results.
---

# CIDR camera-ready

Use this from notification. For CIDR 2027: notified 6 October, camera-ready 4 December 2026, 11:59pm Pacific Time.

Guidelines: https://www.cidrdb.org/cidr2027/cfp.html

## Must

1. Same formatting: double-column ACM `sigconf`.
2. **Copyright notice** at the bottom left of the first page, under CC-BY 4.0, naming CIDR '27, the 17th conference, dates and place. The call gives the exact words, and a class file and Word template that print it: `cidr-2027.cls`, `pubform-CIDR2027.docx`, linked from the page. Use them in place of `acmart`.
3. No page limit, and it may be significantly expanded.
4. Published in the conference's electronic proceedings and by the VLDB Endowment.

```bash
pdftotext -l 1 final.pdf - | tr '\n' ' ' | grep -qE "Creative Commons Attribution 4.0" && echo "notice present" || echo "CC-BY NOTICE MISSING ON PAGE 1"
pdftotext -l 1 final.pdf - | tr '\n' ' ' | grep -oE "CIDR '?[0-9]{2}[^.]*\.[^.]*" | head -1
pdftotext final.pdf - | grep -nEi 'TODO|XXX|\?\?|copyright held|ACM ISBN|permission to make' && echo "LOOK: leftover or ACM notice"
```

ACM's permission block is wrong here. Remove it. Old class files carry last year's dates: check the number, year, and place.

## Should

- Objections from reviews, answered.
- `final-notes.md` from the cutting stage: take what people always ask about.
- Who tried before: restore cut references. Space is free now.
- Claims about products and prices, rechecked this week. Fix or date them: "as of November 2026".
- Labels of measured, computed, and believed.
- A sentence on what would prove you wrong.
- Acknowledgements, with those who disagreed.
- The inclusive writing guidelines.

## Expand or not

If the paper was at six and is whole, leave it. If it lost its evidence to the limit, restore it. Do not exceed what you can keep true by January. Think of the next full paper: what appears here is published, and others may count it as prior publication.

## Registration and presence

Timely registration and in-person attendance by at least one author are mandatory for each paper and demo. The first phase is for authors. Afterward it is first come until full, and it has filled weeks before. Register the presenter now. The committee may have chosen one.

## Output

```text
[CIDR final] due <date PT> · pages <n, no limit>
[Class] cidr-<year>.cls, sigconf two columns
[CC-BY notice] present, right number, year, place · ACM block absent
[Objections] added <n> · [Claims rechecked] <date>, changed <n>
[References restored] <n>
[Registered] <presenter>, named by committee: yes/no
```

## Reverify each cycle

- The notice's words, the class file of the year, and the registration phases.
