---
name: raid-oral
description: Use when preparing a RAID conference talk for an audience of attack and defence researchers and practitioners. Suggests structure from the last program. Does not build slides or fix an official duration.
---

# RAID oral

## How long

The 2026 pages read give no instruction on talk length. The program shows 80-minute sessions with four papers and 60-minute sessions with three, in two parallel tracks, which is 20 minutes per paper including questions. Plan around 15 minutes of speaking until the chair says otherwise.

Source: https://raid2026.org/program.html

## Fifteen minutes

| Time | Slide job |
|---|---|
| 0:00 | The incident or attack that makes anyone care |
| 1:30 | Threat model as a picture with the attacker drawn in |
| 3:00 | Result, one sentence |
| 4:00 | How it works, on one concrete example |
| 9:00 | Evaluation: the deployment view first |
| 12:00 | How to evade it, or how to fix it |
| 14:00 | What defenders should do this week |

## Parallel tracks

Your audience chose you over another session. Put the topic and the payoff on the first slide so late arrivals can decide to stay.

## Demonstrations

Record them. Run against your own test devices, blur addresses and names, and never show a working exploit against an unpatched public target. Conference networks and hardware tokens fail at the worst time.

## Showing numbers

One chart per slide, axis labels large, base rate stated. If the headline is "99 per cent", the next slide should say what that means in alerts per day.

## Questions to expect

- "How would the attacker adapt?"
- "What is the overhead in production?"
- "Does this still hold on the current version?"
- "Where does your ground truth come from?"
- "Did you tell the vendor, and what did they do?"

Prepare a backup slide for each.

## Experience papers

Tell the lessons as decisions: the choice you faced, what you did, what it cost, what you would do now. Rank them, and spend time on the top two.

## No-show consequences

At least one author must present; unpresented papers are removed from the proceedings. Arrange visa letters and a substitute co-author early.

## Rehearsal

Two timed runs, one with a listener from outside your subfield. Ask them to repeat your threat model afterwards. If they cannot, redraw that slide.

## Output

```text
[Talk] <minutes>, slides <n>
[Opening] <incident or figure>
[Demo] recorded / none, scrubbed
[Backup slides] <questions>
[Presenter and substitute] <names>
```

## Reverify each cycle

- Slot length, remote options, equipment notes.
