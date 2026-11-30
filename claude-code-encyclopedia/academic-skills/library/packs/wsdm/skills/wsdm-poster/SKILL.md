---
name: wsdm-poster
description: Use when presenting a WSDM poster, including every Findings paper. Uses the published poster session times and attendance rules. Does not prepare slides.
---

# WSDM poster

Use this for Findings papers (posters only) and for other papers assigned to a poster session.

Program: https://www.wsdm-conference.org/2027/program-overview.html · Rules: https://www.wsdm-conference.org/2027/registration.html

## What is known

The tentative program lists eight poster sessions, 16 to 18 February 2027: each morning 10:00 to 12:00 beside coffee, each afternoon 13:30 to 15:30, and on 16 February also 16:30 to 18:00 and 18:30 to 20:30 with the welcome reception. Paper talks run in parallel with several of them, so your visitors will come in waves at the start and the end.

Board size, orientation, and printing were not on these pages. Do not print before you have them.

Authors are strongly encouraged to present. If exceptional circumstances prevent it, an author still completes an eligible registration and arranges for another registered attendee to present. Unpresented papers may be removed.

## For Findings

A Findings poster is the only presentation the paper gets. Make it the argument, not an advertisement for a talk.

## Structure

Four zones, readable in any order:

| Zone | Content |
|---|---|
| Trace | The example, as the user saw it, 40 words |
| Turn | The single difference in how you handle it, drawn |
| Test | Protocol strip and one plot with interval |
| Trouble | Where it fails, who could be harmed, what is unresolved |

"Trouble" is a full quarter. It starts better conversations than the plot, and the ethics section already gives you the text.

Title: the finding as a sentence. For a negative result say so: "Query rewriting with a language model did not help long sessions, and here is the power we had." Use your own.

## Reception poster

The evening session is loud and people hold glasses. Larger type, less text, one thing to do: guess which result list is the generated one, vote with a sticker, and see the answer under a flap. Sticker votes are not data unless an ethics review says they may be.

## Handing it over

If somebody else presents: a page with the story in five sentences, the three most likely questions with answers, what not to claim, and your phone number. Rehearse by video once.

## Checks

- Text 24 points or more, title readable at four metres.
- Axes and units on the plot, n in the caption.
- Meaning not carried by colour alone.
- No real user names, avatars, or raw queries.
- The repository link is the public one, and works from the conference network.

## Output

```text
[WSDM poster] session <number, time> · track Main/Findings/Short
[Board] <size, source> / not known, do not print
[Zones] trace, turn, test, trouble: <ready>
[Presenter] author <name> / substitute <name, registered, briefed>
[Covered by] registration of <author>
[Privacy check] done
```

## Reverify each cycle

- Session list, board size, and substitute rules.
