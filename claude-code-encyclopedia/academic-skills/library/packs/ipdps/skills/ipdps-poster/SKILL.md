---
name: ipdps-poster
description: Use when presenting parallel computing work as a poster around IPDPS, such as the joint workshop poster session or a student venue with its own call. Does not invent a main-track poster category.
---

# IPDPS poster

The main call for papers describes no poster submission. The workshops page says all workshops take part in a joint poster session on Tuesday 1 June 2027, from 6 to 8 pm. How a poster gets into it, its size and its deadline are set by each workshop and were not on the pages read.

Workshops: https://www.ipdps.org/ipdps2027/2027-workshops.html

## Find your route

```text
1. List workshops whose scope matches.
2. Open each workshop's own call: paper only, or posters too?
3. Note its deadline; these typically fall after main notification (18 Dec for first round).
4. Confirm board size and orientation before designing.
```

A rejected main-track paper can sometimes become a workshop submission; check that workshop's rules on length and prior review.

## Design for an evening session

People arrive with food and little patience.

| Zone | Content |
|---|---|
| Headline | The finding as a full sentence |
| Left | Where the time goes today |
| Centre | Your mechanism as a drawing over a few processes |
| Right | Scaling or cost figure with the baseline named |
| Foot | What does not work yet, contact, code link |

Keep text under about 250 words. Use a font readable from two metres. Use line styles besides colour.

## For algorithm posters

Draw the communication pattern step by step. Put the bound in large type with the model named under it.

## Pitch

Thirty seconds: problem, idea, number. Then ask what scale they run at. The answer tells you which part of the poster to walk through.

## Check the printed size

```bash
F=poster.pdf
command -v pdfinfo >/dev/null || { echo "STOP: pdfinfo missing"; exit 1; }
s=$(pdfinfo "$F" 2>/dev/null | awk '/^Page size/{print $3, $5}'); [ -n "$s" ] || { echo "STOP: cannot read $F"; exit 1; }
echo "$s" | awk '{printf "%.1f x %.1f inches\n",$1/72,$2/72}'
```

Compare the output with the size the workshop states.

## Collect what you hear

Write down the systems people mention and the objections raised. They are the experiment list for the full paper, provided the workshop publication does not use up the novelty you still need.

## Output

```text
[Route] workshop <name> / other, confirmed: yes/no
[Deadline] <date from that call>
[Size] <as stated> vs file <w x h>
[Headline] <sentence>
```

## Reverify each cycle

- Poster session time, workshop calls and sizes.
