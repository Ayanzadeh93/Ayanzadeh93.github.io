---
name: eurosp-poster
description: Use when making the required poster for an accepted EuroS&P paper, or a separate poster abstract for the poster call, noting that the posted poster call still carries 2026 dates. Does not invent board sizes.
---

# EuroS&P poster

## Two different things

| | Accepted paper | Poster track submission |
|---|---|---|
| Required | yes, with the short talk | optional |
| Proceedings | the paper | abstract not in IEEE proceedings |
| Anonymity | final names | not anonymous |

## The poster call, with a warning

Page: https://www.ieee-security.org/TC/EuroSP2027/cfposters.html

It sits under the 2027 header but its dates (abstract dates in May 2026, conference 6 to 10 July 2026) and submission address belong to 2026. Treat the following as last year's rules until a 2027 version appears:

- a three-page abstract including references;
- A4, IEEE conference template;
- title beginning "Poster:";
- authors, contacts and affiliations included;
- on acceptance, a one-page PDF slide with the poster content;
- at least one author registers and attends;
- abstracts planned for informal proceedings in an open repository.

The same page invites authors of symposium papers to present their papers as posters. The abstract should state the research challenge, approach and key contributions; preliminary results are suggested, not required.

## Poster content for a paper

| Panel | Content |
|---|---|
| Banner | Finding as a sentence |
| Top left | Adversary drawing: position, powers |
| Middle | Mechanism, large |
| Right | Results with conditions |
| Bottom | Limits, responsible disclosure status, code link |

## No size stated

Neither page read gives dimensions. Ask the organisers before printing.

## Standing there

Prepare a 20-second and a 2-minute version. Keep a laptop recording for demos. Visitors in security ask "what stops this?" and "did you tell them?"; have both answers on the board.

## Check the one-page slide

```bash
command -v pdfinfo >/dev/null 2>&1 || { echo "STOP: pdfinfo not installed"; exit 1; }
pdfinfo slide.pdf >/dev/null 2>&1 || { echo "STOP: cannot read slide.pdf"; exit 1; }
pdfinfo slide.pdf | grep -E '^(Pages|Page size)'
```

## Output

```text
[Poster] paper / track
[Call version] 2027 / still 2026
[Size] from organisers <x> / unknown
[Banner finding] <sentence>
```

## Reverify each cycle

- New poster call, dates, portal, size.
