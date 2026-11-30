---
name: icfp-related-work
description: Use when situating ICFP work by laws, types, and expressiveness, crediting folklore and pearls, handling own work under full double-blind. Does not prove.
---

# ICFP related work

Use this with the candid question: has Wadler, Hughes, Bird, or a blog done this?

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Where ideas hide

Pearls in JFP and ICFP, mailing lists, package documentation, theses from Oxford, Chalmers, Utrecht, Glasgow, Kyoto, and talks. In this community an idea is credited to where it was first **understood**, also if that is a comment in a library. Search by type signature (Hoogle and its relatives), by law, and by categorical name: the same thing is a banana, a catamorphism, an F-algebra, a fold.

| Their name | Our name | Same up to | Difference that matters |
|---|---|---|---|

Make the table while reading. Two rows with no difference in the last column mean the paper is another one than you thought.

## Relation stated as something checkable

- Encoding: give it, as code in the supplement.
- Law that holds here and fails there: counterexample that runs.
- Type that is inferable here and not there: the error message.
- Cost: benchmark or amortized argument.
- Proof: lines, axioms, what was hard.
- Presentation: admit it. For pearls this is sufficient.

## Libraries

Compare with what programmers use, by version. "Not expressible in lens" has been refuted in many a review. Ask a maintainer if you can do this without revealing yourself.

## Republication

SIGPLAN's policy. Extended abstracts and talks at workshops are normally compatible, published papers are not. State the relation if there is one. Same material at another venue in parallel is out.

## Own work

Full double-blind: identities are hidden until conditional acceptance. Third person: "We build on the work of ...". Nothing should be done in the name of anonymity that weakens the submission. If your language or assistant is yours, speak of it as everyone does. Difficult cases: write to the chair, FAQ first.

You may post drafts and talk. Do not contact members or publicize on widely visible social media or the main lists. Reviewers are asked to turn off arXiv notifications during the period.

## Numeric citations

Required style. So no sentence starts with a number in brackets as its subject: "Gibbons and Hinze [12] show".

## Experience reports and pearls

Reports: cite earlier reports from the same domain and say if it worked in the same ways. Pearls: name the source of each ingredient in a closing paragraph, with affection.

## Output

```text
[ICFP related] same-up-to rows <n>, real differences <n>
[Checkable relations] code <n>, counterexample <n>, error <n>, cost <n>
[Libraries] <names, versions>
[Folklore credited to] <x>
[Own work] third person, hard cases asked <n>
[Publicity] none on lists or wide social media
```

## Reverify each cycle

- Double-blind rules and the FAQ.
