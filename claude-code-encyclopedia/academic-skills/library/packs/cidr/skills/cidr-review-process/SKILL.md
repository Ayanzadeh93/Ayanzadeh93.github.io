---
name: cidr-review-process
description: Use when a CIDR decision arrives. There is one round and no rebuttal, so it reads reviews of an argument and decides the fate of the idea. Does not write replies.
---

# CIDR review process

Use this in early October, in a year like 2027. The call describes one review by the program committee, which selects the program with the organizers. No rebuttal, no revision.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## Reviews of arguments

They differ from reviews of experiments. Classify each remark:

| Remark | Means | Value |
|---|---|---|
| "I disagree" + reason | The argument was understood | High: it is your objection section |
| "I disagree" alone | It touched something | Find out what, in January, at dinner |
| "Interesting, but not new" | Who tried before is missing | High: get the reference |
| "Not convincing without experiments" | Wanted VLDB, or evidence was indecisive | Decide which |
| "Obvious" | Two years late, or well argued | Ask a third person |
| "Unclear what is proposed" | No figure, or too many | Rewrite |
| "Too broad" | Consequence without a proposal | Cut |
| "Vision with no system" | Say what you would build first | Cheap to fix |
| "Fun" | Good | Keep |

A paper with one champion and one enemy has done its work. Lukewarm reviews on all sides are the real failure.

## Accepted

1. Register in the authors' phase, the same week. Capacity is limited.
2. Wait for word on who presents. It may be named by the committee.
3. Use the two months: expand, or sharpen. Put the reviewers' best objection into the text, and answer it better than in August.
4. Check whether co-authors' other plans cite this as under review.

## Not accepted

The idea had one look by forty people. Choose:

- **Build it.** The reviews tell which piece doubters need. Then a full paper at SIGMOD, VLDB, ICDE, or OSDI.
- **Say it elsewhere.** SIGMOD Record, a workshop at SIGMOD or VLDB, HotOS, HotStorage, a blog.
- **Sharpen and return next year.** The slot renews. Only if the crack is wider by then.
- **Drop it.** Some beliefs survive.

No rule about resubmission is in the call.

## Keep the disagreement

Do not answer reviewers. Write the answer you would have given, at most one page, for yourself. Half of it belongs in the paper, and the other half in the drawer.

## Output

```text
[CIDR decision] accept / reject
[Champion] <yes/no> · [Enemy] <yes/no, reason>
[Missing ancestor] <reference>
[Best objection] -> section <n> of the final version
[Registered] <date> · [Presenter] named by committee / us
[Idea's fate] build / say elsewhere / return / drop
```

## Reverify each cycle

- Whether a response phase or resubmission rule has appeared.
