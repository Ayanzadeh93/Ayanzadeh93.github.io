---
name: csf-poster
description: Use when a CSF author is asked for a poster or wants a one-page visual for a session or workshop conversation. Does not assume CSF 2027 holds a poster session.
---

# CSF poster

## Status

The CSF 2027 pages read on 2026-12-07 do not announce a poster session, size or upload. Co-located workshops and any short-talk session publish their own instructions. Print nothing until someone asks.

## If asked, a foundations poster

Foundations posters fail by shrinking the paper onto a board. Choose one theorem.

| Region | Content |
|---|---|
| Headline | The guarantee in a sentence a security engineer understands |
| Left | Attacker picture with arrows for read and write |
| Centre | Definition in words beside symbols |
| Right | Theorem with assumptions as a bulleted list |
| Bottom | Counterexample that motivated it, link |

## Rules and judgments

At most three inference rules, large. The full system stays in your hand as a printed sheet for the two visitors who want it.

## Colour

Mark public and secret, or trusted and untrusted, consistently, and add a shape or label so the distinction survives colour blindness and grey printing.

## Opening line

"Here is a program everyone would call safe, and here is the run where it leaks." Then wait.

## Tool posters

Show input, annotation burden, verdict and time on one worked file. A scan code leading to the repository replaces installation text.

## Size check once you have the dimensions

```bash
command -v pdfinfo >/dev/null 2>&1 || { echo "STOP: pdfinfo not installed"; exit 1; }
pdfinfo poster.pdf >/dev/null 2>&1 || { echo "STOP: cannot read poster.pdf"; exit 1; }
pdfinfo poster.pdf | awk '/^Page size/{printf "%.0f x %.0f mm\n", $3*25.4/72, $5*25.4/72}'
```

## Output

```text
[Poster] requested by <who> / not needed
[Theorem chosen] <number>
[Size] <given> / unknown
```

## Reverify each cycle

- Any poster or short-talk call for the symposium or its workshops.
