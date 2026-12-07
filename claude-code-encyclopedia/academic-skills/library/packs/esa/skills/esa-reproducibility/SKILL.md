---
name: esa-reproducibility
description: Use when making an ESA paper's results checkable: proofs complete in a full version for Tracks A and S, pinned code, data and scripts for Track E. Gives an audit. Does not certify the results.
---

# ESA reproducibility

## No stated checklist

The ESA 2026 page read gives no reproducibility form, data policy or artifact requirement. What follows is what makes a result survive a careful reader.

## For proofs (Tracks A and S)

- Put every omitted proof in the appendix; the call allows the appendix to be an entire full version.
- Keep statement numbers identical in body and appendix.
- Have a coauthor who did not write a proof check it and sign a line in a log.
- Test algorithms on small inputs against brute force. Randomized claims: simulate the failure probability for small parameters and see whether the bound is even plausible.

A Track S paper has an extra test: hand the new proof to someone who knows the area less well and ask them to reconstruct it an hour later. If they cannot, it is shorter but not simpler.

## For experiments (Track E)

| Layer | Pin |
|---|---|
| Code | Commit hash in the paper or appendix |
| Dependencies | Versions, lock file or container |
| Data | Download script with checksums |
| Runs | One script per table and figure |
| Results | Raw logs kept, not only summaries |

A provenance stamp costs little:

```bash
{ git rev-parse HEAD; git status --porcelain | head; uname -a; cc --version | head -1; date -u; } > results/provenance.txt
```

A non-empty status listing means the numbers came from uncommitted code. Rerun after committing.

## From raw logs to the table

Generate tables with a script that writes LaTeX. Hand-copied numbers drift. When a reviewer or a coauthor asks where 3.4x came from, the answer should be a command.

## Randomness

Fix and report seeds, and also report variation across seeds. A single lucky seed is not a result.

## Hardware dependence

Say which conclusions should carry to other machines (cache miss counts, number of comparisons) and which may not (wall time ratios near 1). Where possible report both an operation count and a time.

## Public record

The appendix is not published in the proceedings. If readers are to find your full proofs or logs later, post a full version and an archived code release, and cite them from the final paper.

## AI assistance

The ESA 2026 call page read states no rule on generative AI. The publisher of LIPIcs, Dagstuhl, requires substantive use to be disclosed, with type, purpose and the extent of human review. Log such use as you work, including generated code that ended up in your measured implementation.

Policy: https://drops.dagstuhl.de/docs/gen-ai

## Quick audit questions

1. Can a new student regenerate Figure 2 from a clean checkout?
2. Is any instance unavailable to others, and is that said?
3. Does every constant used in the analysis have a place where it is chosen?

## Output

```text
[Proofs in appendix] <n of m>
[Second check] <lemmas>
[Code] <commit> [Data] <scripted: yes/no>
[Tables from script] yes/no
[Public full version] planned at <place>
```

## Reverify each cycle

- Any new reproducibility or artifact rule in the call.
