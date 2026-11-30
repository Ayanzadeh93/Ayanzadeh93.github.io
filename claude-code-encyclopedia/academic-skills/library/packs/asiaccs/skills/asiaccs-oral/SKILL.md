---
name: asiaccs-oral
description: Use when preparing an AsiaCCS talk for general security researchers. Tells the attack or defence as a case from the victim's side and handles live demos safely. Does not design posters.
---

# AsiaCCS oral

Use this when the program is published. The main conference page said "to be announced", so no slot length is stored. Ask.

Site: https://asiaccs2027.cityu.edu.mo/

## Open as a case

A victim who did everything right. What they saw. What happened. Stop. "Where was the mistake?" Half the room will guess wrong, and your false assumption is the answer.

1. The case (1 min).
2. The assumption (1 min): drawn, crossed out.
3. Threat table (1 min): can, cannot, why realistic. Leave it on a corner of the later slides.
4. The mechanism (4 min): three steps, each with one picture.
5. Evidence (3 min): denominators aloud. What was not affected, and why.
6. The adaptive adversary (2 min): "if I wanted to break this".
7. Disclosure (1 min): dates on a line, what was fixed, what was not.
8. What to change on Monday (1 min): one line for vendors, operators, researchers.

For a defence, begin with an attack that everyone knows and end with what still gets through. For measurement, show the world map of what you could not see. For SoK, show the table and let one empty column be the talk.

## Demos

Recorded, always. Own devices and accounts. Blur everything, then look again at the corners. No live targets, no conference Wi-Fi, no audience phones without explicit consent and approval. Side channels do not work on demand: record, with a clock.

Never show a working payload against something unpatched. Say it is withheld.

## Accessible to the other six tracks

One slide of vocabulary at the point of need. Acronyms spelled once aloud. Code at eight lines. Assembly only if the point is an instruction. Colour plus shape.

## Questions

"Did you disclose?" "Would it work if they rate-limited?" "What about the new version?" "How do you know that the base rate is real?" "Why not just X?" Prepare for the hostile and for the naive. Some questions are from vendors: answer what is public.

## Output

```text
[AsiaCCS talk] minutes <n, source>
[Case] victim <x>, assumption <x>
[Threat table] on screen throughout
[Denominators] said · [Not affected] shown
[Break ourselves] minute <n>
[Demo] recorded, own devices, blurred twice, nothing unpatched
[Monday] vendor, operator, researcher
```

## Reverify each cycle

- Slot, format, and remote rules.
