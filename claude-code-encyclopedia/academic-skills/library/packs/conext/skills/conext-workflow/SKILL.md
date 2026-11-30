---
name: conext-workflow
description: Use when scheduling a CoNEXT paper through a round, early reject, and a possible one-shot revision. Tracks the 12-month lock and the opt-ins due before upload. Does not draft content.
---

# CoNEXT workflow

Use this to keep two calendars: the round, and the lock that follows a rejection.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Both rounds, read on 29 November 2026 (23:59 AoE)

| Step | December round | June round |
|---|---|---|
| Registration | 27 Nov 2026 | 28 May 2027 |
| Paper | 4 Dec 2026 | 4 Jun 2027 |
| Early reject | February 2027 | late July to early August 2027 |
| Decision | 31 Mar 2027 | 10 Sep 2027 |
| Camera-ready | 30 Apr 2027 | 11 Oct 2027 |
| Major revision due | 28 May 2027 | 12 Nov 2027 |
| Decision on revision | 21 Jun 2027 | 14 Dec 2027 |
| Its camera-ready | 30 Jul 2027 | 21 Jan 2028 |
| Issue, direct or revised | June or September 2027 | December 2027 or March 2028 |

December registration had closed when this was written. If no paper was registered, plan for June.

## The lock

A paper rejected at any stage may not go to any CoNEXT deadline within 12 months of its initial submission. Submitted 4 June 2027 and rejected in August: the next allowed CoNEXT deadline is the first one on or after 4 June 2028. Write that date down on the day you submit.

## Things due before or with the paper

They are easy to miss because they are not in the text.

1. Opt-in for ACM badges, before the submission deadline. It cannot be added later.
2. An artifact summary in the appendix, if you will release anything. The promise is checked at camera-ready.
3. The `.bbl` file. New in 2027.
4. An ethics statement, even one sentence.
5. Disclosure of generated text: a footnote for phrases, an appendix entry for more.

## Plan by stage

**Ten weeks out.** Measurement ethics settled, since approvals take longer than experiments. **Six weeks.** Testbed frozen. Competing traffic decided. **Four weeks.** Long or short decided by what exists. **Two weeks.** Reference audit: open each one, because entries can be checked for fabrication. **One week.** Anonymity pass on captures, host names, and AS numbers.

## While it is under review

A paper in one-shot revision is still under review. It cannot go elsewhere unless you withdraw it. Keep the testbed alive through the revision date: two months is short to rebuild one.

## If it goes wrong

| Event | Do |
|---|---|
| Early reject | Use the weeks. Pick a venue other than CoNEXT |
| Revision with a list you cannot meet | Withdraw and say so, or argue in the cover letter before spending two months |
| Testbed dies in round | Tell chairs only if claims are affected. Re-measure a reference point |

## Output

```text
[CoNEXT plan] round <Dec/Jun> · next date <AoE>
[Opt-ins] badge <yes/no> · artifact summary <yes/no> · bbl <ready> · ethics <written> · AI note <where>
[Lock date] <initial submission + 12 months>
[Testbed kept until] <date>
[Risk] <item -> decision>
```

## Reverify each cycle

- Every row of the table, and registration being separate from the paper.
