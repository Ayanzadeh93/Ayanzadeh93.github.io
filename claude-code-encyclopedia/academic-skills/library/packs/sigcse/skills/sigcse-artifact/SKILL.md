---
name: sigcse-artifact
description: Use when packaging a SIGCSE tool, assignment, instrument, or curriculum so that a teacher elsewhere can adopt it, with anonymous sharing in review and a lasting archive after. Does not claim badges.
---

# SIGCSE artifact

Use this for ERT above all, where enabling adoption is a criterion.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1

## No evaluation committee

The papers page describes no artifact evaluation and no badge. The evaluator is the colleague who tries in August, alone, with thirty minutes. Prepare for this person. Contribution and impact in ERT: "The work enables adoption by other practitioners".

## The adoption kit

| Folder | Contains |
|---|---|
| `start/` | One page: what, for whom, hours, what you need, first ten minutes |
| `teach/` | Slides in editable form, speaker notes, timing that really happened |
| `do/` | Assignments, starter code, data |
| `assess/` | Rubric, sample answers, common errors. Solutions **not here**, on request with proof of teaching |
| `tool/` | Source, container, hosting cost per student, accounts, what is logged |
| `study/` | Instrument, guide, codebook, scoring |
| `adapt/` | Shorter version, other language, no-cost version, large class, online |
| `LICENSE` | Content CC BY, code MIT or similar |

`adapt/` is what decides. Say what can be dropped without harming it, and what cannot.

## Try it on a stranger

Give the folder to somebody who teaches another course and watch without helping. Count the questions. Each is a missing sentence. Three such sessions improve the paper too: "two instructors who had not designed it needed 3 and 5 hours" is evidence.

## Students' data in a tool

What it logs, where, for how long, who sees it. Can it run locally? Can an institution switch off logging? What would the privacy officer ask? Many tools are not adopted because these lines are missing. Accessibility: works with a keyboard and a screen reader, tested with which.

## In review

Anonymous copy: no names in slides, code headers, course numbers, domain names, or commit history. Assignments that can be found by a search engine reveal you: rename and reword, or describe them.

```bash
K=kit; test -d "$K" || { echo "STOP: no $K folder"; exit 1; }
grep -RInEi '[a-z0-9._-]+@[a-z0-9.-]+\.(edu|org|com|ac\.[a-z]+)|canvas\.|moodle|blackboard|gradescope\.com/courses|piazza\.com' "$K" | head
grep -RInE '\b(CS|CSE|COMP|CSCI|EECS|INF|CIS) ?-?[0-9]{2,4}[A-Z]?\b|(Fall|Spring|Autumn|Winter) 20[0-9]{2}' "$K" | head
find "$K" -iname '*solution*' -o -iname '*answer*key*' -o -iname '*.git' | head
find "$K" -name '*.docx' -o -name '*.pptx' | while read -r f; do unzip -p "$f" docProps/core.xml 2>/dev/null | grep -oE '<(dc:creator|cp:lastModifiedBy)>[^<]+' | sed "s|^|$f |"; done
```

Office files carry their author. Clean them.

## After acceptance

Archive with a version and DOI, link in the final paper, contact for solutions. State which version the study used. Third-party material: permission, especially copyrighted exercises. Answer mail: adoption starts with one.

## Output

```text
[SIGCSE kit] folders <n of 8> · first ten minutes tested
[Strangers] <n>, hours <n>, questions fixed <n>
[Adapt] shorter / language / free / large / online
[Privacy] logged <x>, local run <y/n> · [Accessible] keyboard, reader tested
[Anonymous copy] course numbers, office metadata, domains: clean
[Solutions] separate · [Licence] <x> · [DOI] <x after acceptance>
```

## Reverify each cycle

- Whether an artifact or resource track was added.
