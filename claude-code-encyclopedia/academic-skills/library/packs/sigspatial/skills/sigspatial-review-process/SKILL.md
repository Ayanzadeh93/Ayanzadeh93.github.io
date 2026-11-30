---
name: sigspatial-review-process
description: Use when SIGSPATIAL decisions arrive: full, short, or reject. Interprets reviews under single-blind and settles the 4-page or 3-page choice. Does not write responses.
---

# SIGSPATIAL review process

Use this in the first days of August, in a year like 2026. The call lists no rebuttal: the mail is the end of the discussion and the start of a short clock.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

## Three outcomes

**Full.** Ten pages, talk. Camera-ready in about four weeks.

**Short.** Based on the reviews, the committee may accept a full submission as a 4-page short paper (references included), in the proceedings, with a poster and a lightning talk. Both are mandatory: a paper is removed from the proceedings if they are not presented.

**Reject.**

## Deciding on short

| Question | Leans to accept | Leans to decline |
|---|---|---|
| Does one result stand in four pages? | Yes | It needs all the cases |
| What did reviewers doubt? | Breadth | Correctness |
| Is a journal version planned? | Yes, TSAS or similar, with clear extension | The conference paper was to be it |
| Is the topic crowded now? | Yes | No |
| Can someone travel for a poster? | Yes | No |
| Fee? | Covered, or 3-page option | Not covered |

Then four pages (subject to the article fee) or three (a poster paper without fee, by request before a date in August). The default is four. All authors decide, as the list is fixed.

## Reading reviews that know your name

Look for what the reviewer could not have known from the paper alone. If it came from your earlier work, the relation between the two was not clear on the page.

Sort the rest:

| Type | Example | Action |
|---|---|---|
| Space | "Location is just a feature" | The shuffle test belongs in the paper |
| Split | "Random split leaks" | Rerun with blocks |
| Place | "Only Beijing taxis" | Another city |
| Unit | "Depends on grid" | Add sizes |
| Baseline | "Where is kriging / R-tree / last week?" | Add it |
| Theory | "Bound is loose" | Discuss, or prove tightness |
| Novelty | "Known in databases" | Read that literature |
| Map | "Figure unreadable" | Redraw |

Space, split, and baseline comments decide papers here. Place and unit usually move one from full to short.

## If rejected

The short and applications deadlines in 2026 were two weeks after the research paper deadline, long before decisions, so they are no refuge. Look at MDM, SSTD, EDBT, or a journal. For a vision in disguise, the vision track next year.

## Output

```text
[SIGSPATIAL decision] full / short / reject
[Short choice] 4 pages / 3-page poster by <date> / decline, agreed by all
[Comments] space <n>, split <n>, place <n>, unit <n>, baseline <n>, other <n>
[Deciding comment] <one>
[Earlier-work confusion] <where>
[Next venue] <name, deadline>
```

## Reverify each cycle

- Outcomes, whether a response exists, and the poster request date.
