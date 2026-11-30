---
name: sigspatial-writing-style
description: Use when writing SIGSPATIAL prose and maps. Leads with a place and a question, states the spatial property, and places the AI statement. Does not check limits.
---

# SIGSPATIAL writing style

Use this for text and figures. Names are visible in review.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

## A place, a question, an answer that is wrong

First paragraph: where, what someone needs to know there, and what today's method says. "An ambulance dispatcher asks which of two stations is closer. By straight line it is A. Across the river with one bridge it is B, by eleven minutes." Replace with yours, from data. A map beside it with two marks shows it faster than the text.

Second paragraph: the spatial property that explains the error. Third: your idea, which uses that property. Fourth: what was measured, where else it holds, and where not.

## Words

| Word | State |
|---|---|
| Near | Euclidean, network, travel time, at what hour |
| Accurate | Metres, at which percentile, where |
| Region | Administrative, grid with size, or learned |
| Real time | Update interval and delay |
| Large scale | Extent, count of geometries, vertices, pings |
| Generalizes | To which place, not seen in which way |
| Trajectory | Sampling interval and map matching |
| Dense, sparse | Number with unit of area |
| Ground truth | Who surveyed it, when, with what error |

Results change with the unit of area. Say what happens at a second grid size.

## Maps

A figure that is a map has: scale bar, north if not up, coordinate system in the caption, date, source with licence, legend in the figure, colours that survive grey printing and colour blindness, and a class break rule. Use equal-area projections for densities. Show uncertainty or missing data as hatching. A map where every city glows only shows where people live: normalize.

Do not print a home, a school route, or a rare species' location.

## First person, in the open

Cite and describe your earlier systems by name, and state what is new with numbers. Reviewers can check, so help them. Single-blind also means you must not lean on who you are.

## AI statement

By the 2026 call, use of generative tools to create content is permitted, must be fully disclosed in the work, and the chairs may desk-reject if it is not marked. The call suggests a statement in the acknowledgements, naming the tool and what it generated: text, tables, graphs, code, data, citations. Write which. Tools are not authors. ACM changed its general policy in May 2026 on writing help, and this call predates or differs from it: follow the call of your year.

## Output

```text
[SIGSPATIAL prose] <section>
[Opening] place, question, wrong answer, property: <present or missing>
[Second place / grid size] reported: yes/no
[Vague words] <word -> definition>
[Maps] scale, CRS, date, source, legend, grey-safe: <n of n>
[Privacy] no home, route, or sensitive site shown
[AI statement] <tool, what> in acknowledgements / none used
```

## Reverify each cycle

- The AI statement rule, which ACM is changing.
