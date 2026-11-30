---
name: uai-author-response
description: Use when posting replies in the UAI discussion period. Answers correctness first, posts repaired statements, and keeps a tone that can be public. Does not start new projects.
---

# UAI author response

Use this in the discussion period (23 April to 2 May in 2026). Authors are free to provide responses and engage further with reviewers. There is no separate rebuttal document and the instructions give no length. OpenReview has its own limit per post.

Instructions: https://www.auai.org/uai2026/submission_instructions

## Write for three readers

The reviewer, who remembers little. The area chair, who reads everything at the end in twenty minutes. The public, if the paper is accepted. So: short posts, one topic each, headed by what they answer.

```text
**Q1 (proof of Theorem 2, step 14).** Thank you, the step as written needs A4, which we
had not listed. With A4 it holds: [three lines]. Without A4 a weaker rate d log n / n
follows from L5 [two lines]. We will add A4 to the statement and give the weaker rate as
a corollary. No other result uses step 14.

**Q2 (is A3 realistic?).** It holds when ... It fails when ... We turned it as a dial on
the simulation of Sec. 5: coverage 0.95, 0.94, 0.91, 0.83 at violation 0, 0.1, 0.3, 1.0
(nominal 0.95). This goes in Fig. 2.

**Q3 (relation to X 1987).** X proves our Prop. 1 for Gaussian noise; we did not know it
and will cite it. Thm. 2 and 3 are not implied: X needs ..., which fails in ...
```

Contents invented. Pattern to copy: concede exactly, repair, bound the damage.

## Rules of thumb

- Correctness concerns get the first post and the most care. State how far an error reaches.
- New numbers with conditions, n, and intervals.
- When you shrink a claim, quote the new sentence.
- Where a reviewer misread, give the place, and improve the text: "we will write".
- Do not answer the same thing three times. Refer.
- No pressure: never mention scores.
- No links. External resources that may reveal you are forbidden, anonymous hosts included if in doubt.
- No identity, including "as we showed in".

## Final summary to the area chair

Two hundred words, last day but one: main concerns, what was resolved and how, what remains, which claims changed. Neutral. Chairs use it.

## Uploading

The instructions say any part may be updated **until the submission deadline**. A revised PDF in the discussion is not described. Put changed text into the post.

## Output

```text
[UAI discussion] posts <n>, topics <list>
[Correctness] conceded <x>, repaired <x>, reach <x>
[Claims changed] <old -> new sentence>
[Dial result] <numbers with conditions>
[Anonymous, no links] yes · [Readable in public] yes
[AC summary] sent <date>, words <n>
```

## Reverify each cycle

- Window, post length, and whether revisions may be uploaded.
