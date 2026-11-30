---
name: mobisys-poster
description: Use when submitting or making a MobiSys poster or demo. Applies the published 2027 rules on prefix, two pages, A1 size, and in-person presence. Does not turn a paper into slides.
---

# MobiSys poster

MobiSys 2027 publishes its poster and demo calls. Use them and not general advice.

Posters: https://www.sigmobile.org/mobisys/2027/call_for_posters/ · Demos: https://www.sigmobile.org/mobisys/2027/call_for_demos/

## Rules side by side, read on 29 November 2026

| | Poster | Demo |
|---|---|---|
| Abstract | 2 letter pages with figures and references | 2 pages, plus 1 for special requirements |
| Title begins | `Poster:` | `Demo:` |
| Format | Two columns, 10 points or more | Same template as full papers |
| Names | Need not be anonymized | Need not be anonymized |
| Published work | Novel, emerging, or ongoing | Already published systems welcome |
| Extra | | Optional video of at most one minute, YouTube link in the abstract |
| Board | A1, easels provided | Booth or table |
| Published | Site, proceedings, ACM library | Site, proceedings, ACM library |
| Present | One author registers and comes | One author is expected to register and come |
| Prize | Best Poster | Best Demo |

Submission sites, dates, and the poster template were still to be announced.

The full paper call is separate and does not say that accepted papers get a poster.

## Choose

Poster for what you want to discuss, demo for what you want people to touch. Posters are selected for quality, originality, relevance, and the discussion they might start. "Early-stage" and "unconventional" are welcome there, so do not hide the uncertainty. Demos are selected for interest, must be explained by someone who understands the system, and are not marketing.

A poster abstract goes into the ACM library. Think about what it leaves for a full paper: the paper call admits overlap with earlier work published at a workshop, and does not mention posters. Ask before you assume.

## Two pages

Half a page: problem and why now. One page: idea and how it is built, with a photo. A third of a page: first result, with n and its weakness. The rest: questions you want to be asked. References count inside the two pages.

## On A1

A1 is 594 by 841 mm, smaller than many conference boards. That is room for about 250 words. Use portrait unless told otherwise, since easels are narrow.

- Title as a finding or a question.
- A photograph of the device with a hand for scale.
- One plot, with points for each person or place.
- One drawing of the mechanism.
- A line: "We do not know yet whether ...".
- Link and contact.

Print on something an easel can hold flat. A fabric poster slips off.

## At the easel or the booth

Bring the object, even broken. Let people hold it. For a demo: a visitor should do something within ten seconds, see a reaction within one, and understand why within a minute. Plan for 300 phones in the room, no reliable Wi-Fi, one power socket, and a battery that lasts the session twice. Bring the recording.

## Output

```text
[MobiSys poster/demo] type <poster/demo> · prefix present: yes/no
[Abstract] pages <n of 2> (+1 for demo needs) · points <n>
[Question for visitors] <one>
[A1] words <n> · photo, plot, mechanism, unknown: <yes/no each>
[Demo needs] power, space, radio, light: <list> · video <seconds of 60>
[Overlap with a later paper] asked: yes/no
[Present] <name, registered>
```

## Reverify each cycle

- Both calls: site, dates, template, size, and presence. Several fields said "to be announced".
