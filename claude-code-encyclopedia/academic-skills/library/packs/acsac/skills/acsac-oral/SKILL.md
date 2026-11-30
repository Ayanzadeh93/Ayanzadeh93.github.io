---
name: acsac-oral
description: Use when preparing an ACSAC talk for researchers and practitioners together. Built as a shift at the desk that the paper improves. Does not handle case studies.
---

# ACSAC oral

Use this with your slot from the program. The pages read gave no length. Ask. Presentation is in person, with limited exceptions.

Program: https://www.acsac.org/2026/program/papers/

## One shift

The audience is mixed: professors, agencies, vendors, administrators. Tell one working shift, before and after.

| Part | Show |
|---|---|
| 08:00 | The desk. The queue, the log, the ticket. Something ordinary |
| 08:40 | The moment the present tool fails. Pause |
| Why | One picture of the cause |
| What we did | The mechanism, on that ticket |
| 08:40 again | With it |
| A month | Alarms per person per day, what broke, what was missed |
| An attacker who read this | What they would try, what happened |
| What it takes | Hours, people, money, undo |
| The shelf | Where to get it, badges, licence, who maintains |

For an attack paper: the attacker's working day. For a measurement: what you would have seen at this desk for years. For R+R: "You quote this number. Here is when it holds." Show the original authors' figure and yours on the same axes, and thank them.

## For practitioners

Say product names and versions factually. Leave a slide titled "On Monday", with three lines that do not need the paper. Put its address there.

## For researchers

One slide with the design of the evaluation: base rate, independence of the red team, sample. They decide on it.

## Demonstrations

Recorded, own systems, nothing unpatched. A dashboard needs zoom: show one row.

## Agentic and AI content

Model and date on the slide. Success judged by effect. If a model wrote the code shown, say so.

## Questions you will get

"Did the SOC keep it?" "What did it miss?" "Does it work with product X?" "Who maintains it?" "How do I turn it off?" "Did you tell the vendor?" And from the hard topic: "Does it apply to agents?"

## Output

```text
[ACSAC talk] minutes <n, source>
[Shift] desk <who>, ticket <x>
[Month] alarms <x>, broke <x>, missed <x>
[Monday] three lines, address
[Evaluation slide] base rate, independence, sample
[R+R] same axes, authors thanked / not R+R
[Presenter in person] <name>
```

## Reverify each cycle

- Slot, session type, and presence rule.
