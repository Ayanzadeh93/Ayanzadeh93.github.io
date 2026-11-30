---
name: icfp-supplementary
description: Use when deciding what an ICFP paper keeps within 25 or 12 pages, what goes to the marked appendix, and what to upload as anonymous supplement, including mandatory proof scripts. Does not prove.
---

# ICFP supplementary

Use this in the last three weeks.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Three containers

| Container | Limit | Read by | Put there |
|---|---|---|---|
| Body | 25, or 12 for reports | Everyone | Everything the claims need, AI Use section included |
| Appendix, optional, **clearly marked** | None | Those who choose | Cases, rules in full, long calculations |
| Supplement, PDF or tarball | Uploaded at submission | Those who choose | Proof scripts, code, data |

Bibliography not counted. Over the limit or wrong format: desk rejected. External links to supplement are **not permitted**. Everything anonymized.

The call says that the body, bibliography, and appendix rule holds for papers and pearls "in either case" with reports. In the paragraph on reports it repeats 12 pages excluding bibliography.

## Proof scripts

If mechanized proofs constitute a main contribution, provide the scripts. They are inspected for correspondence between paper and formalization. If the proofs of claimed results are not presented at submission, they may not be presented in the response.

```text
supplement/
  README            assistant and version, build command, minutes, axioms with command
  MAP               paper item -> formal name -> file:line -> statement, side by side
  src/              complete; builds offline from pinned dependencies
  holes             empty file, or list with the claims affected
```

Check for traces: module names with your university, author fields in package files, copyright headers, editor backup files, `.git`, compiled interfaces with paths.

```bash
D=supplement; test -d "$D" || { echo "STOP: no $D folder"; exit 1; }
grep -RInwE 'sorry|Admitted|admit|postulate|believe_me|assert_total|unsafeCoerce|trustMe' "$D" | head -20; echo "^ each needs a line in holes"
grep -RInEi '^ *(author|maintainer|copyright|homepage|bug-reports|source-repository)' "$D" --include='*.cabal' --include='*.opam' --include='package.yaml' --include='*.toml' --include='*.agda-lib' --include='LICENSE*' | head
grep -RInE '/home/[a-z]|/Users/[A-Za-z]|@[a-z0-9.-]+\.(edu|ac\.[a-z]+|org|com|nl|se|fr|de|jp)' "$D" | head
find "$D" \( -name .git -o -name '*~' -o -name '*.hi' -o -name '*.olean' -o -name '*.agdai' -o -name '*.vo' -o -name .DS_Store \) | head
for f in README MAP; do ls "$D"/$f* >/dev/null 2>&1 || echo "MISSING $f"; done
```

## From 30 to 25

1. The second instance of a construction that works in the same way.
2. Cases of proofs without the new ingredient, to the appendix.
3. Syntax and typing of the host language.
4. Benchmarks that show no difference: a sentence.
5. Related work without a checkable relation.
6. Cleverness in examples.

Not: the broken naive definition, axioms, limits, AI Use.

## Pearls

No appendix. If it needs one, it is not a pearl yet.

## Final

Two extra pages, for responding to reviewers: 27 and 14.

## Output

```text
[ICFP containers] body <n>/<25 or 12>, appendix marked <n>, supplement <size>
[Scripts] complete, MAP rows <n>, holes <0 / n with claims>
[Identity] packages, paths, interfaces: clean
[Links] none external
[Cut] <items> · [Kept] naive failure, axioms, limits, AI Use
```

## Reverify each cycle

- Limits, whether links are allowed, proof policy.
