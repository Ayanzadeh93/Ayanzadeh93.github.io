---
name: stacs-reproducibility
description: Use when making a STACS paper's proofs checkable by others: complete full version, dependency of lemmas, parameter settings, computational certificates and AI-use records. Gives audit steps. Does not certify correctness.
---

# STACS reproducibility

## Reproducing a theory paper means re-deriving it

For most STACS papers the thing to reproduce is the argument. The pages read set no checklist for this, so the following is practical discipline.

## The lemma audit

For each lemma, ask a second author to fill one line:

| Lemma | Uses | Hypotheses actually used | Checked by | Open doubt |
|---|---|---|---|---|

Two findings are common. A hypothesis in the statement is never used, which often signals a gap elsewhere. Or a hypothesis is used but not stated, which is a gap.

## Parameter ledger

Asymptotic proofs hide mistakes in the order of choosing constants. Write one list: which constant is fixed first, which depends on which. Example (invented): choose ε from the target ratio; choose k = ⌈8/ε⌉; choose the sample size s = k^3 log n; only then require n at least n0(k). Put this list in the paper, near the start of the analysis. A reviewer who can see that no constant depends on itself relaxes.

## Small-instance testing

Implement the algorithm naively and compare with brute force on random small inputs. This is not evidence for the paper; it is a bug detector for you.

```bash
set -e
for seed in $(seq 1 2000); do
  python3 gen.py "$seed" > in.txt
  a=$(python3 fast.py < in.txt)
  b=$(python3 brute.py < in.txt)
  [ "$a" = "$b" ] || { echo "disagree at seed $seed: $a vs $b"; exit 1; }
done
echo "2000 seeds agree"
```

For reductions, test both directions: yes-instances map to yes, and no-instances to no. One direction is routinely forgotten.

## Full version

The call lets you include an anonymized full version as the appendix. Do this when possible. It means every claim in the 15-page body has its proof one click away, and it prevents the "proofs deferred to full version" complaint. Keep the numbering of statements identical between body and appendix; use the restatable environments of the thm-restate package or manual restatement with the same number.

## AI-use log

Because the call requires disclosure and discussion of AI tools used for research, keep a dated log while working: tool, what you asked it for, what you took from the answer, how you verified it. Reconstructing this the night before is unreliable. The responsibility stays with the authors regardless of where a wrong step came from, as the call states.

## Output

```text
[Lemmas checked twice] <n of m>
[Constant order] written: yes/no
[Boundary cases] <passed / failing list>
[Both reduction directions] yes/no
[Full version appendix] yes/no
[AI log] kept: yes/no
```

## Reverify each cycle

- Appendix and AI disclosure rules.
- Whether any artifact process has been introduced.
