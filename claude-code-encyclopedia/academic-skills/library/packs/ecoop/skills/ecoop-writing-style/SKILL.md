---
name: ecoop-writing-style
description: Use when writing ECOOP prose: motivating programs, calculi introduced by need, theorems read aloud, tools described by task, each by category. Does not cut pages.
---

# ECOOP writing style

Use this while the text is still soft.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Length is a choice you make for someone

There is no limit. The call warns that reviewers have a fixed time budget for each paper, and that "Brevity is a virtue". Think of the budget as a fixed number of attentive pages, perhaps eighteen. Decide which they are, place them first, and let the rest be reference material that nobody must read in order.

## One program, all the way

Choose a program that is small, plausible, and contains the whole difficulty. Introduce it on page 1 and return to it in every section: what the old system says about it, the typing derivation, the reduction, the analysis result, the machine code, the error message. Readers who lose the calculus find the way back through it. A new example in each section hides the fact that no single one needs everything.

Show the program **as somebody would write it**. Desugar in front of the reader.

## A calculus by need

Present each construct with the program that fails without it. Sequence: smallest core that shows the problem, rule that fixes it, program that breaks the rule, repair. Figures with forty rules are reference. The text shows three, the ones that differ from what is known, with the changed premise marked.

| Element | Say first |
|---|---|
| Syntax | What is missing compared with the language people use |
| Judgement | Read it in words: "under assumptions Γ, e may be shared by ..." |
| Rule | Which premise is new and what goes wrong without it |
| Theorem | What a programmer may now rely on |
| Proof | The invariant, and the case in which it nearly fails |
| Side condition | Whether a compiler can check it and how |

## Claims about practice

"Programmers struggle with" is empirical and needs a source or data. "Expressive" needs a program. "Lightweight annotations" needs a count per thousand lines. "Usable" needs people. "Scales" needs the largest program and the one that did not finish.

## By category

**Replication.** Name the claim replicated, quoting it. Say what was kept, changed, unknown. Keep a neutral voice, and report contact with the original authors. A failed replication describes the difference in context before it doubts the result.

**Experience.** Practitioners read it. Situation, choice, consequence, what you would do differently. Dates and sizes. Negative results in headings.

**Pearl.** Every line has to earn its place. The reader should feel they could have found it. No evaluation section pretending to be one.

**Brave new idea.** State the bet, what would refute it, and the first evidence.

## Anonymity in prose

Third person for own work: "We extend Smith's [2004] earlier work". Nothing done in the name of anonymity should weaken the submission. Keep the system's real name if it has history, since the FAQ says not to rename.

## Generated text

ECOOP follows the ACM policy as quoted in the call: tools are permitted if nothing is plagiarized, misrepresented, or falsified, if the whole represents the authors' work and is not primarily the tool's output, and if the authors take responsibility for all of it. Proof sketches produced by a tool and not redone by hand are the likeliest violation in this field.

## Output

```text
[ECOOP prose] category <x> · attentive pages: <which>
[One program] appears in sections <list>
[Rules explained] <n>, new premise marked
[Theorem in words] <what may be relied on>
[Claims about practice] <n>, sourced <n>
[Category demands] <met / missing>
[Generated text] policy conditions checked by <who>
```

## Reverify each cycle

- The AI section and category descriptions.
