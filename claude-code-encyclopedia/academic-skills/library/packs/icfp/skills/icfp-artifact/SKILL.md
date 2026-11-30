---
name: icfp-artifact
description: Use when preparing ICFP artifact evaluation after conditional acceptance: proofs, languages, and libraries that others can extend. Avoids stating rules 2027 has not published. Does not change the paper.
---

# ICFP artifact

Use this from 7 May 2027, prepared in April.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Stated

Authors of conditionally accepted papers are encouraged, and not required, to submit supporting materials. A separate committee assesses how they support the work in the paper. Success gives a seal on the paper. A further seal marks artifacts made available, by ACM's badging guidelines. No influence on acceptance. You will be encouraged to make the material public, for example as source materials in the ACM Digital Library.

The 2027 artifact page said on 30 November 2026 that no information was available yet. Dates, form, and badge names are therefore unknown. Look again in April.

## Three sorts

**Proofs.** Evaluators check that it builds, that statements match, that axioms are as declared. Offer the MAP of the supplement with both statements in one view. Provide an exercise: "weaken this hypothesis, see which lemma fails".

**Language or compiler.** Container with the tool, the examples of the paper by number, an editor-free way to run them, and five programs which must be rejected with their messages. A tutorial of fifteen minutes that ends in a program the evaluator wrote.

**Library or pearl code.** A file that loads in the standard REPL, with the sections of the paper as headings, doctests, and nothing else. Elegance counts here.

## Long life

Haskell, OCaml, Agda, Lean, Rocq, Scala move quickly. Vendor dependencies. Provide a Nix or container recipe **and** the built image. A continuous build that tells you when a new compiler breaks it. State the last version that works.

```bash
command -v docker >/dev/null || { echo "STOP: docker is missing"; exit 1; }
IMG=icfp-artifact; docker image inspect "$IMG" >/dev/null 2>&1 || { echo "STOP: build the image $IMG first"; exit 1; }
docker image inspect "$IMG" --format '{{.Architecture}} {{.Size}} bytes'
docker run --rm --network none "$IMG" make check; echo "check exit $?"
docker run --rm --network none "$IMG" make rejected; echo "rejected programs exit $?"
docker run --rm --network none "$IMG" make axioms | head -20
docker run --rm "$IMG" sh -c 'ls; test -s MAP && head -5 MAP'
```

## Claims table

| Claim (section) | Where | Command | Minutes | Not supported |
|---|---|---|---|---|

Fill the last column: claims about performance on other machines, about users, about generality. Evaluators ask, and it is better to have said.

## Reuse

For the available seal: permanent archive, DOI, licence. Upload to Hackage, opam, or the assistant's index is good for users and no archive. Both.

## Same days as the revision

The revision is due on 1 June. If a mandatory item changes a theorem, the artifact changes too. One person owns consistency: MAP regenerated after each commit of either.

## Output

```text
[ICFP artifact] sort <proofs / language / library> · page for 2027 read <date>
[Offline build] exit 0, <minutes>, arch <x>
[MAP] statements side by side <n>, axioms equal paper
[Tutorial] 15 minutes, tried by <who>
[Rejected programs] <n>, messages match
[Claims] <n>, not supported <n, said>
[Consistency owner] <who> · [DOI] <x>
```

## Reverify each cycle

- The artifact page in April.
