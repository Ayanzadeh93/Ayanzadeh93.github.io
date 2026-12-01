---
name: ccc-topic-selection
description: Use when deciding whether a complexity result belongs at CCC, how to state its contribution to the study of power under limited resources, and where else it could go. Does not draft.
---

# CCC topic selection

Use this when the theorem is believed and before it is written.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## Scope in a sentence

The absolute and relative power of computational models under resource constraints, and all that is connected to or motivated by it. Complexity-adjacent areas are especially encouraged: coding theory, cryptography, game theory, learning, logic, privacy.

## Write the theorem as a comparison

```text
<model A with resource r> can / cannot <task> that <model B with resource s> can,
   unless <consequence>,
   and the gap is <quantity>, which is <tight / not known to be tight>.
```

If it does not fit, the paper may be about algorithms (then SODA, ESA, ICALP) or about structure in mathematics. A connection theorem ("a derandomization of X implies a bound for Y") fits well: the comparison is between statements.

## What sort of advance is it?

| Sort | Reader asks |
|---|---|
| New lower bound | Which barrier does it avoid or live with? |
| Improved bound | Why is this parameter regime the one that matters? |
| New upper bound or simulation | Was the opposite believed? |
| Equivalence, reduction | What becomes possible that was not? |
| New model or measure | What question was unaskable before? |
| Simpler proof | What does it generalize to? |
| Barrier | Which plans of other people does it end? |
| Conditional hardness | Is the hypothesis doing all the work? |

Choose one. Two are a sign of two papers.

## Barriers early

Relativization, natural proofs, algebrization, locality, lifting limits, known oracle separations. For a lower bound state in the first pages where the argument escapes, or that the setting is below the barrier. For conditional results state the strength of the assumption beside older ones.

## Is it ready?

The authors certify that they completely understand, and have verified, all details, and can answer questions about it. The committee may ask for an interview. A paper where the third author "trusts" Lemma 7 is not ready. The submission is posted publicly, so an error is public as well.

## Numbers of papers

Nobody can be coauthor of more than three submissions.

## Neighbours

STOC and FOCS for breadth of interest. ITCS for new concepts. RANDOM and APPROX, ICALP, STACS, MFCS. LICS and CSL for logic. COLT for learning, TCC and CRYPTO for cryptography, QIP and TQC for quantum, IPEC for parameterized. ToC, SICOMP, computational complexity, ToCT for journals.

## Output

```text
[CCC fit] comparison: <sentence> / elsewhere <venue>
[Sort] <one> · [Barrier] avoids by <x> / below / not applicable
[Assumption] <x>, compared with <older>
[Every author understands every lemma] yes / not yet: <who, which>
[Per author] <n>/3
```

## Reverify each cycle

- The human-author and understanding rules, which were introduced for 2027.
