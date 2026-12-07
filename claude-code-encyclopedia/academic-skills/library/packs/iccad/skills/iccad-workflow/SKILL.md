---
name: iccad-workflow
description: Use when scheduling an ICCAD submission around EDA tool runs, abstract and paper deadlines, rebuttal and camera-ready, using the 2026 calendar as a pattern. Does not state 2027 dates.
---

# ICCAD workflow

## The 2026 calendar, for pattern only

| Step | 2026 date | Note |
|---|---|---|
| Abstract, with title and all co-authors | 7 April | 23:59 AoE, none accepted later |
| Paper | 14 April | 23:59 AoE, no extensions for any reason |
| Reviews out for rebuttal | 10 June | |
| Rebuttal due | 17 June in the PDF call, 20 June on the website | pages disagree |
| Notification | 11 July | |
| Camera-ready and author registration | 24 August in the PDF call, extended to 4 September on the website | |
| Conference | 8 to 12 November | |

All of these are over. No 2027 dates were published on the pages read on 2026-12-07. If the next cycle follows the same shape, an early April abstract is about four months away; treat that as a guess and watch iccad.com.

## EDA work is limited by runs and licences

Plan backwards from the likely deadline around:

- licence seats for commercial tools, shared with courses and tapeouts;
- place-and-route or SPICE jobs that take days per design;
- process design kit access and what its terms let you publish;
- GPU time if a model is trained.

```text
week -12  benchmark designs and PDK fixed; baseline flow reproduces known numbers
week -8   method runs end to end on small designs
week -6   full benchmark runs begin; one script per table
week -3   draft at 8 pages, figures final in layout
week -2   ablations that reviewers will ask for
week -1   abstract in HotCRP with every co-author
week 0    submit a day early; no code changes after the freeze
```

## Decide the corresponding author before submitting

The call page asks for exactly one corresponding author, whose membership and institution decide the article processing charge and waivers, and the PDF call says this cannot change after acceptance. Settle it with co-authors in the abstract week.

## Freeze the author list early

The abstract stage collects all co-authors, and the camera-ready rules forbid changing the author list. A forgotten student is hard to add later.

## Job log

```bash
LOG=runs.tsv   # design <tab> flow <tab> status <tab> hours
[ -r "$LOG" ] || { echo "STOP: no $LOG"; exit 1; }
awk -F'\t' '$3!="ok"{print "not finished:", $1, $2, $3; n++} {h+=$4} END{printf "%d unfinished, %.1f tool-hours so far\n", n+0, h}' "$LOG"
```

Look at it twice a week in the last month. Designs that fail to route are the usual late surprise.

## Rebuttal and summer cover

Reviews arrived in June and the camera-ready fell in late summer, when students are often on internships. Before submitting, record who can rerun each table in June and who holds the HotCRP account in August, and check that an internship agreement does not block either.

PDF call for the dates marked above: https://confcats-siteplex.s3.amazonaws.com/iccad/files/iccad26-cfp_web-17.pdf

## Output

```text
[Target cycle] <year>, dates confirmed: yes/no
[Longest job] <hours> x <designs>
[Corresponding author] <name>
[Next milestone] <date, owner>
```

## Reverify each cycle

- All dates, time zone, abstract contents, corresponding author rule.
