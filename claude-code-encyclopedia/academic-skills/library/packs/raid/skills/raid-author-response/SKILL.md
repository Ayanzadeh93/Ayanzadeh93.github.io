---
name: raid-author-response
description: Use when an author wants to reply to RAID reviews, handle a chair query or an ethics question, or turn a rejection into a revision plan. Drafts text. Does not presume a rebuttal window.
---

# RAID author response

## Is there a response phase?

The 2026 call states no major or minor revision rounds, and the pages read on 2026-12-07 do not mention a rebuttal. Notification follows submission by about twelve weeks. So do not prepare a rebuttal as part of your plan, and do not mail reviewers. If the 2027 call introduces one, its rules replace this.

Sources: https://raid2026.org/call.html · https://raid2027.org/

## If chairs write to you

Answer the question asked, with dates and documents.

```text
To: program chairs
Re: submission <id>, question about <ethics / overlap / anonymity>

Facts: <what happened, with dates>
Documents: <approval, vendor correspondence, prior paper>
Change: <what we will alter, if anything>
```

Keep anonymity toward reviewers if the thread can reach them; ask the chairs.

## Withdrawal and overlap problems

If you discover that a co-author sent related work elsewhere, tell the chairs at once. Parallel submission counts as dishonesty under the call, and a prompt correction is better than discovery.

## Turning reviews into a work list

| Comment type | Example | Action |
|---|---|---|
| Missing baseline | "compare with X" | Run it or document why impossible |
| Threat doubt | "attacker would simply do Y" | Implement Y |
| Data doubt | "dataset is dated" | Collect a newer slice |
| Reading error | "does this need root?" | State it on page two |
| Taste | "not significant enough" | Add scale evidence or change venue |

Give each item an owner and a cost in days. Do the cheap reading fixes first, then the one experiment that two or more reviewers asked for.

## A note for the next committee

```text
Previous version: <venue, year>, rejected.
Main concerns: <three>
Changes: <section by section>
Not changed, with reason: <list>
```

Some venues require this; writing it now is cheap either way.

## Tone, if you ever do get to answer

Concede true points in a sentence, correct factual errors with a section number, and promise only what fits the camera-ready. Do not argue about a reviewer's expertise.

## While you wait

Twelve weeks is long. Keep servers, sandbox images and raw data intact until notification, and note any vendor patch that appears, since it changes the camera-ready disclosure text.

## Before resubmitting elsewhere

Check that the threat still exists. A patch released during review changes the story from "this works" to "this worked on these versions, and here is what the fix leaves open". Check novelty again too: three months of preprints may have appeared, and a reviewer at the next venue will know them.

## Output

```text
[Response channel] none / chair query
[Draft] <text>
[Work list] item, owner, days
[Resubmission target] <venue, date to verify>
```

## Reverify each cycle

- Existence of rebuttal or revision options.
