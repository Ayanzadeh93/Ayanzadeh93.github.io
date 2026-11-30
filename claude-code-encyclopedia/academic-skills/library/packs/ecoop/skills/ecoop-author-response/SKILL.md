---
name: ecoop-author-response
description: Use when writing an ECOOP response, which has no length limit, or the cover note of a revision. Orders by truth, answers with programs and pointers. Does not run new studies.
---

# ECOOP author response

Use this in the response period (11 to 15 January or 22 to 26 March 2027).

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## No limit is a trap

"Responses have no length limit." Reviewers have one. Write two layers:

1. **Half a page that can be read alone.** The three points that decide, each in three sentences.
2. **Details by reviewer**, quoted and numbered, for those who look for their own question.

Say so at the top: "The first part is complete in itself."

## Answer with a program

The strongest answer in this community is ten lines that behave as you say. If a reviewer believes that an encoding exists, write the encoding, and show the line at which it stops working. If a reviewer believes that a program breaks soundness, show the derivation that fails and the premise that blocks it.

```text
R2 asks whether covariance of the receiver breaks preservation:

    class Box<+T> { own T x; void set(own T y) { x = y; } }

This class is rejected: rule T-Method requires T invariant in an owned parameter position
(Fig. 6, third premise). Without this premise the program above is the counterexample.
We took it for granted. It belongs next to the rule.
```

Invented. The shape is: question, program, rule, pointer, and admission of what the text lacked.

## Order

1. Truth: theorems, definitions, unsound cases.
2. Facts misread, with place and line.
3. Need and comparison: separating programs.
4. Evidence: what is in the paper or supplement and was not seen.
5. Category.
6. Everything else as a list in one line each.

The call sets no rule about new results. If you add one, label it, keep it small, and do not build the case on it. A proof case written out is better than a new benchmark.

## Wrong theorem

Say so in the first sentence. Give the repaired statement, the changed proof step, the programs which are lost, and the effect on the implementation. If the repair is not certain, say what is.

## Confidential channel

Conduct, identity, and conflicts go to the chairs and not into the response.

```bash
test -s response.txt || { echo "STOP: response.txt is missing or empty"; exit 1; }
wc -w response.txt; head -c 2500 response.txt | wc -w
grep -nEi 'our (previous|earlier|prior)|github\.com|we (developed|maintain|released)' response.txt || echo "no identity phrase"
```

The response stays anonymous. "We maintain the compiler" tells who you are.

## Cover of a revision

| Request (quoted) | Done | Where | What left the paper for it |
|---|---|---|---|

Then changes nobody asked for, briefly. A marked copy. If a claim changed, abstract and introduction follow. Reviewers are probably the same, therefore write to them as people who read it: "You asked ...". Do not repeat the history of the first round.

## Tone

Thank once. Concede plainly. Do not rate reviews. Do not explain the reviewer's field to them.

## Output

```text
[ECOOP response] layer 1 <words>, layer 2 <words> · due <date>
[Truth] <n answered with program / derivation>
[Misread] <n, with line> · [Need] separating programs <n>
[New material] none / labelled <x>
[Theorem repaired] <statement, programs lost> / no
[Identity] clean · [Chairs] <matter> / none
[Revision table] requests <n>, text removed in exchange listed
```

## Reverify each cycle

- Window, length rule, and any rule about new results.
