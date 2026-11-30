---
name: recsys-oral
description: Use when preparing a RecSys talk. Applies the published presenter instructions on advance slides, 16:9, no own laptop, and proxies, and builds around one exposure. Does not make posters.
---

# RecSys oral

Use this with the presenter instructions of your year. The 2026 file is linked from https://recsys.acm.org/recsys26/presenter-instructions/

## 2026 rules that shape the talk

- In person. If you cannot come, a co-author or colleague presents.
- Two concurrent sessions on main stages. Length and questions depend on paper type, and the track chairs tell you. The file gives no minutes.
- Slides are submitted in advance, by 24 September 2026, 11:59 pm CDT: PDF or PowerPoint, 16:9, up to 1 GB, file named by the paper title only. No Keynote or Google Slides.
- You cannot use your own laptop. Clicker, monitor, timer.
- Animations are not recommended. Custom fonts are safe only in PDF. Speaker notes show only from PowerPoint.
- Late changes: on a thumb drive, at the AV table, at least one day before. None on the day.
- Be there 15 minutes before and stay for the session.

So make static slides. A build that needs animation becomes two slides.

## Story

1. **What was shown.** One real or realistic screen. Ten seconds of silence.
2. **What was not.** The items the person, or the provider, lost.
3. **The assumption** behind it. One line.
4. **Without it**: your idea, on the same screen.
5. **How we would know**: the evidence type, and why it fits the claim. Say what it cannot show.
6. **Result**, with the simple baseline in the plot.
7. **Who lost.**
8. **What to do tomorrow**, for a practitioner, and what to study next.

Steps 5 and 7 earn this audience's trust.

## Accessible by default

The instructions ask: describe visuals aloud, caption videos, use the microphone, avoid flashing, uncrowded slides, no meaning by colour alone, a natural pace. Write the descriptions into the notes: "the line for new users, at the bottom, stays flat".

## Video, if required

Match the talk's length. Record it from the same slides in one take. It doubles as backup. Captions corrected by hand: item names are always wrong.

## Questions

"Did you tune the simple ones?" "What does it do to small providers?" "Would it hold with exposure bias removed?" "Language model memory of the items?" "Did people notice?" "Can we have the data?"

Put contact details on the last slide, as the instructions suggest.

## Output

```text
[RecSys talk] type <x>, minutes <n, from chairs>
[Slides] 16:9 pdf/pptx, title as file name, submitted <date>
[Static] no animation needed
[Screen shown] <exposure> · [Assumption] <line>
[Evidence fit] said aloud · [Who lost] slide <n>
[Descriptions] in notes for <n> visuals
[Presenter] <name> / proxy <name> · [Video] <date or not required>
```

## Reverify each cycle

- The presenter file of the year, since dates and formats are specific to it.
