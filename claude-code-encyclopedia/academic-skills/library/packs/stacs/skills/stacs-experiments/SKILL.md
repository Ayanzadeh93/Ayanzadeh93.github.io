---
name: stacs-experiments
description: Use when a STACS theory paper includes experiments, computer-assisted case checks, SAT or LP certificates or worked computations and you need to decide what they support. Gives reporting rules. Does not replace proofs with measurements.
---

# STACS experiments

## Where computation fits at a theory venue

The pages read on 7 December 2026 state no rule about experiments. STACS papers are judged as theory, so computation is support, with one exception: when a finite computation is part of a proof.

| Role of the computation | What the paper must give |
|---|---|
| Part of the proof (case enumeration, certificate) | Exact claim checked, method, how a reader can verify it |
| Evidence for a conjecture | Range tested, and the word "conjecture" beside it |
| Illustration of constants or behaviour | Small, honest, and clearly not the contribution |
| Performance study | Probably belongs at an algorithm engineering venue |

## Computer-assisted proofs

State in the theorem or right under it that the proof uses computation. Then specify:

1. The finite family checked and why it covers all cases. This reduction is the mathematical content and belongs in the body.
2. The algorithm used for the check, in pseudocode or precise prose.
3. A certificate when possible: a DRAT proof from a SAT solver, a dual solution of a linear program with rational entries, a list of strategies for a game.
4. A short independent checker. A reviewer trusts forty lines of checking code more than a thousand lines of search code.

Avoid floating point in any step that the theorem rests on. Use exact rationals or interval arithmetic and say which.

## A minimal verifier pattern

```python
from fractions import Fraction

def check_dual(A, b, c, y):
    """Certify min c.x, Ax >= b, x >= 0 is at least b.y using exact arithmetic."""
    y = [Fraction(v) for v in y]
    assert all(v >= 0 for v in y), "dual entry negative"
    for j in range(len(c)):
        lhs = sum(Fraction(A[i][j]) * y[i] for i in range(len(b)))
        assert lhs <= Fraction(c[j]), f"column {j} violated"
    return sum(Fraction(b[i]) * y[i] for i in range(len(b)))
```

The paper then says: the value returned is the claimed bound, and the files with A, b, c and y are in the anonymized supplement.

## Conjecture support

If you tested all graphs up to some size, say which generator, which isomorphism handling and the size, and what a counterexample would look like. Do not write "experiments confirm the bound is tight". Experiments can only fail to refute.

## AI tools used in the research

This matters especially for computational parts. The STACS 2027 call says use of AI tools for conducting research must be explicitly disclosed and discussed in all submitted papers, with their specific uses described in detail. If a model proposed a gadget, wrote the search code or suggested a proof step, say so, and say how a human verified it. Write the disclosure as ordinary methods text, with no author-identifying details.

## Output

```text
[Role] proof / conjecture / illustration / performance
[Exact claim checked] <statement>
[Certificate] <format> [Checker] <lines, language>
[Arithmetic] exact / interval / floating (not acceptable for proof)
[AI use] <none / described in section n>
```

## Reverify each cycle

- Whether the call adds rules on computer-assisted proofs or data.
- The AI disclosure sentence.
