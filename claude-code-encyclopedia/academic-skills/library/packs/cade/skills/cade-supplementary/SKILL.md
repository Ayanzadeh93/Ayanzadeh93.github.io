---
name: cade-supplementary
description: Use when deciding what goes in a CADE appendix: overflow proofs, extra tables and encodings, while the 16 or 10 page body stays self-contained. Does not move claims out.
---

# CADE supplementary

The call's rules for appendices are specific:

- Proofs of theoretical results that do not fit may be provided in an appendix.
- Considering material beyond the page limit is at the reviewers' discretion.
- Submissions must be self-contained within the limit.
- An appendix may appear in the published version only if the paper including it complies with the page limit.

Call: https://fscd-cade.science.ru.nl/calls/papers-cade

## What that means

Write as if the appendix may be unread, and as if it will vanish from the proceedings. Publish a long version with proofs somewhere citable and permanent, and point to it from the final paper.

## Good appendix

Full cases of the inductions, restated lemmas with the same numbers as the body, per-division tables, encoding listings.

## Bad appendix

A definition needed to read a theorem, the main experimental table, or the only description of an algorithm.

## Check

Delete the appendix and read the paper. Every theorem must have a proof idea, every claim its evidence.

```bash
command -v pdftotext >/dev/null || { echo "STOP: install poppler"; exit 1; }
pdftotext paper.pdf - | grep -nE '\?\?' && echo "BROKEN references"
pdftotext paper.pdf - | grep -ciE 'see (the )?appendix'
```

Count the pointers and ask for each whether the sentence still informs without the appendix.

## Order the appendix for a skeptic

Put the proof of the main theorem first, then the lemmas it uses in dependency order, then the routine facts. A reviewer with twenty minutes will read from the top.

## Mechanisation as appendix

If the proofs are machine checked, a short table mapping each paper statement to its formal name and file is worth more than pages of prose proof.

## Output

```text
[Appendix] <pages>, contents <list>
[Body self-contained] yes/no
[Long version] where, when
```

## Restating results

Use the restatable theorem facility of your LaTeX setup so appendix statements cannot drift from the body. A lemma restated by hand with one hypothesis missing is a reliable source of reviewer alarm.

## Reverify each cycle

- Appendix rule.
