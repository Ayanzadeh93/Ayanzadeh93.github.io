---
name: esop-author-response
description: Use when writing the ESOP rebuttal in its three days or the change list for a round 1 revision. Puts soundness first and separates yes, no, and open. Does not extend results.
---

# ESOP author response

Use this on 7 to 9 December (round 2) or 20 to 22 July (round 1).

Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## Rules known

ESOP uses an author rebuttal phase. The pages give three days and neither a length nor a rule on content. Look in EasyChair. Without one, aim for a page and a half: a committee member reads many in one evening.

## Day plan

**Day 1.** Read. State each reviewer's version of the theorem. Try every suspected counterexample mechanically. Nobody writes yet.
**Day 2.** One author drafts, one attacks. The attacker's job is to read as the most critical reviewer would.
**Day 3.** Cut, anonymize, submit by noon.

## Three sorts of answers

Reviewers trust a text that contains all three:

```text
YES.  R1 asks if the invariant survives abort. It does: Def. 12 closes it under crash
      steps, and Lemma 14 (page 17) is the case. We should have said so at Def. 12.

NO.   R2 asks about higher-order store. The model cannot express it, because the domain
      equation is stratified by rank (Sec. 3.1). Sec. 8 will not claim otherwise.

OPEN. R3 asks if completeness holds for the fragment without loops. We do not know. Our
      attempt fails at the rule for choice, for the reason in the last paragraph of Sec. 6.
```

Invented. Copy the labels. A rebuttal in which each answer is YES is not believed.

## Soundness

If a reviewer found a real error: say that it is real, give the corrected rule or side condition, the changed case of the proof in five lines, which examples are affected, and whether the implementation or the mechanization already had the right version. Often it does, and the paper's figure has a typo: point to the file and line.

If the reviewer is mistaken: walk through their example. State at which step your rule blocks it and by which premise. Do not say "clearly".

## Originality

State the relation to the cited work from the table (embedding, separating example, instance). Two lines with an example do more than a paragraph of adjectives. If you did not know the work, say so, give the relation as far as you can establish it in two days, and say what remains.

## Anonymity

It holds. Do not link. Do not mention "our development at". If a reviewer guessed, neither confirm nor deny.

```bash
test -s rebuttal.txt || { echo "STOP: rebuttal.txt is missing or empty"; exit 1; }
wc -w rebuttal.txt
grep -nEi 'our (previous|earlier)|github\.com|https?://|we (maintain|developed)' rebuttal.txt || echo "no identity phrase"
grep -nEi 'clearly|obviously|trivial|unfortunately the reviewer|misunderst' rebuttal.txt && echo "LOOK: rewrite these"
```

## Round 1 revision: the change list

| # | Request (their words) | Done | Where | Effect on claims |
|---|---|---|---|---|

Order as received. Where you declined, the reason and what you did in its place. Below: page count in LNCS, as each addition counts in January. Same people read it, therefore refer to their examples by name.

## Output

```text
[ESOP response] rebuttal / change list · due <date> · words <n>
[Soundness] real <n: repaired>, mistaken <n: premise>
[YES / NO / OPEN] <n / n / n>
[Relations given] <n>
[Identity] clean · [Attacker] <who>
[Change list] <n of n>, declined <n, reason>
```

## Reverify each cycle

- Dates, and length if EasyChair states one.
