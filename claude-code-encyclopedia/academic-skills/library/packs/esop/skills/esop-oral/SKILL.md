---
name: esop-oral
description: Use when preparing an ESOP talk at ETAPS in Copenhagen before an audience drawn from four conferences. Teaches one idea and one hard case. Does not assume a time slot.
---

# ESOP oral

Use this from March.

Call: https://etaps.org/2027/conferences/esop/

## Known

On site, 12 to 15 April 2027. All accepted papers are presented. No talk length was given on the pages read on 30 November 2026. Plan 18 minutes and adjust when the program appears.

## Who is there

ETAPS runs four conferences together. Your room may hold model checkers, category theorists, software engineers, and language people. Many chose the talk by its title. The invited speakers range from automata theory and program verification to language design and work at a cloud provider.

So: no acronym without its expansion, no framework name as an explanation, no rule in full before minute eight.

## Shape

| Minutes | Content |
|---|---|
| 0 to 2 | A program, and the question one would ask about it |
| 2 to 4 | What known methods answer, and the line at which they stop |
| 4 to 6 | The natural repair, and the program that breaks it |
| 6 to 9 | The idea in a drawing. What is tracked, owned, indexed, counted |
| 9 to 12 | One rule or definition, used on the program |
| 12 to 14 | The hard case: why it almost fails and what saves it |
| 14 to 16 | What you can do with it: case studies, tool, mechanization |
| 16 to 17 | What it cannot do |
| 17 to 18 | Back to the first program |

Minutes 4 to 6 are the part that people remember. A beautiful wrong repair teaches more than the right one. Give it time.

## Draw states, not derivations

Derivation trees cannot be read from the tenth row. Draw what they mean: boxes for resources, arrows for time, worlds as nested regions, traces as lines. Put the formal object next to it in small type for those who want to check it.

## Category

*Experience report*: begin with the cost. "It took 14 person-months; here is what we would not do again". Show the list of workarounds. *Fresh perspective*: use the board if there is one, or slides that build like it. Derive everything. No evaluation.

## Questions from four communities

| Who | Asks | Have ready |
|---|---|---|
| FoSSaCS | Is it an instance of ...? | The relation, or "unknown" with the obstacle |
| TACAS | Can it be automated? | What is decidable, time on examples |
| iFS | Who would use it on what? | The practice line |
| ESOP | Higher-order state? Concurrency? Effects? | Table yes/no/open |

The table slide is the most used backup of all.

## Poster and tool demos

The joint call says that poster and tool demo sessions are organized over the week. If your work has a tool, ask about a place. Announce it on the last slide.

## Rehearse

Explain the first nine minutes to someone from another of the four fields, without slides. Where they ask, a slide is missing.

## Output

```text
[ESOP talk] slot <from program>, planned 18
[Wrong repair] <x>, minutes <n>
[Rule shown] <one> · [Hard case] <x>
[Cannot do] <x>
[Backups] yes/no/open table, relation, automation, user
[Listener from another field] <who, questions>
[Poster or demo] requested <y/n>
```

## Reverify each cycle

- Program and lengths.
