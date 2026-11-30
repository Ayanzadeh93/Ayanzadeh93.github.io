---
name: ecoop-topic-selection
description: Use when deciding whether programming languages work belongs at ECOOP and in which of its four categories: research, replication, experience, or pearl and brave new idea. Does not draft.
---

# ECOOP topic selection

Use this to pick a category before writing, since each is a different promise.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Scope, in its own history

ECOOP began with object orientation and now covers all practical and theoretical investigations of programming languages, systems, and environments. It asks for innovative solutions to real problems and for evaluations of existing solutions. The last part is unusual: an evaluation with no new artifact is welcome in its own right.

## Four categories

| | Promise to the reader | It fails when |
|---|---|---|
| Research | The state of the art moved | The advance is a feature list |
| Replication | A published experiment was reconstructed **in a different context**, to validate its results | It only reran the authors' scripts |
| Experience | Known PL techniques applied in practice, or tools. Industry papers are read by practitioners. Negative results are welcome | There is no lesson beyond the product |
| Pearl / Brave New Idea | A known idea explained elegantly, or an unconventional idea that will take time to substantiate. May be short | It is a research paper without its evaluation |

Choose by the sentence you can defend today. "Our type system is sound and checks 40 libraries" is research. "The reported defect reduction does not hold for Kotlin" is replication. "We ran gradual typing on 2 MLoC for a year, and these three things hurt" is experience. "Here is why every effect handler is an object" is a pearl.

## The program on the table

Whatever the category, put one program of ten lines on the table, and say what happens to it: rejected with a better message, accepted where it was not, proved, faster, easier to change. If no program can be written down the work may be fine, but ECOOP readers will ask for it.

## A test for each kind of advance

| Work | Ask |
|---|---|
| Type system | Which programs people write become typable, and which stop being so? |
| Semantics | Which observation did the earlier model get wrong? |
| Analysis | Which client becomes possible, at what cost, on which code? |
| Compiler or runtime | Which programs lose? |
| Tool or environment | What task, by whom, compared with what they do now? |
| Language design | Which program is now shorter **and** which is now longer? |
| Mechanization | What was found wrong on the way? |

## Round

Two deadlines. Round 1 was 19 November 2026 and had passed when read. Round 2 is 11 February 2027. A paper rejected in one round and sent to the immediate next one can be desk-rejected unless it differs sufficiently. Revisions can be submitted at any later round.

## Neighbours

OOPSLA for the same scope with a journal publication. PLDI when implementation is the core. POPL when the theorem is. ICFP for functional programming. ESOP for foundations in the European spring. CC for compilers. ISSTA and ICSE when testing or engineering practice carries the weight. Reformatting is light here: PACMPL and TOPLAS layouts are accepted at submission, so a POPL or OOPSLA rejection can be revised without rebuilding the document.

## Output

```text
[ECOOP fit] research / replication / experience / pearl or brave new idea / elsewhere <venue>
[Program on the table] <what happens to it>
[Promise] <sentence defensible today>
[Programs that lose] <x>
[Round] 1 / 2 · [Earlier ECOOP round] none / rejected in <round>, changed how
```

## Reverify each cycle

- Categories, both dates, and the resubmission rule.
