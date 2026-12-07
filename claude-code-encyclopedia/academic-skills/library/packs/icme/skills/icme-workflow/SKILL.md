---
name: icme-workflow
description: Use when planning an ICME submission backwards from the paper deadline through rebuttal, notification, camera-ready and registration. Gives owners and a freeze point. Does not write.
---

# ICME workflow

ICME has one paper deadline with no earlier abstract deadline in the published dates, then a rebuttal window, then a short run to camera-ready.

Dates: https://2027.ieeeicme.org/about/important-dates

## Published dates

| Step | 2027 |
|---|---|
| Regular and special session papers | 30 December 2026 |
| Rebuttal | 26 February to 4 March 2027 |
| Notification | 24 March 2027 |
| Camera-ready and author registration | 10 May 2027 |
| Conference | 13 to 17 July 2027 |

Confirm the time zone and hour on the dates page. The page mixes AoE and Pacific time for different items.

## Backwards plan

The deadline falls in the holidays, so move everything that needs another person earlier.

- Four weeks out: claim sentence written, baselines chosen, datasets licensed.
- Three weeks: main table filled with real numbers. Listening or viewing study started if you need one, because raters disappear in late December.
- Two weeks: full six-page draft. Cut now, not on the last day.
- One week: a co-author reads only title, abstract, figure 1 and the tables, then states the claim back.
- Three days: anonymity pass over PDF, supplement, video, audio files and code.
- One day: upload a complete version to CMT. Replace it later if you improve it.

## CMT chores that block

Create accounts for every author, enter conflict domains for yourself and co-authors, pick exactly one primary subject area, and answer the student, industry and double-blind questions. Do this in the first week.

## After submitting

Keep seeds, configs and raw outputs. The rebuttal is one page and arrives about eight weeks later. Block that week now.

## Parallel tracks of work

| Track | Starts | Blocks |
|---|---|---|
| Data access and licences | day 0 | every experiment |
| Baseline reproduction | week 1 | main table |
| Rating study setup and ethics | week 1 | perceptual claim |
| Figure 1 draft | week 2 | the story |
| Supplement video | week 3 | anonymity pass |

Draw figure 1 early. If it cannot be drawn, the claim is not yet clear.

## Kill criteria

Agree in advance what stops the submission, for example: the gain over the strongest baseline is inside seed variation one week before the deadline, or the rating study shows no preference. A paper held for ACM Multimedia or the next cycle is cheaper than a rejection that burns the idea with reviewers who will see it again.

## The rebuttal week

Between 26 February and 4 March keep one person free with working environment and data. Archive the exact submission state with a tag so numbers quoted in the rebuttal come from the code that produced the paper.

## Output

```text
[ICME plan] weeks left <n>
[Owner] paper <name> · experiments <name> · CMT <name> · anonymity <name>
[Freeze] results <date>, text <date>
[Risks] <raters, compute, licence, holiday>
[Next action] <one>
```

## Reverify each cycle

- All dates and their time zones.
