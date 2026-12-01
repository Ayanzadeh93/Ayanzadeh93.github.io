---
name: ccc-related-work
description: Use when presenting prior bounds, techniques, and concurrent results at CCC with exact parameters and correct attribution, checked by people. Does not survey.
---

# CCC related work

Use this in weeks 5 and 2.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## A table of bounds

| Result | Model | Bound | Restrictions | Technique |
|---|---|---|---|---|
| <1987> | depth d | exp(n^{1/(d-1)}) | constant d | switching |
| <2021> | same | ... | d up to log n / log log n | ... |
| This paper | | | | |

Parameters in one notation, converted by you, with the conversion in a footnote or appendix. Note hidden restrictions (constant error, explicit function, promise). Include upper bounds, so that the remaining gap is visible.

## Techniques have owners

Besides the theorem, trace the idea: where was this hybrid, this restriction, this lifting gadget, this polynomial first used for this purpose? "All papers are expected to accurately report references and provide proper attribution of ideas to prior work." Write for each main ingredient: from whom, what we changed, why it did not suffice.

Sources beyond conferences: ECCC comments and revisions, lecture notes, theses, blog posts, workshop talks, MathOverflow. Mathematics: additive combinatorics, algebraic geometry, probability. A lemma may be known there under another name since 1962.

## Ask

Send the statement of the main lemma to two people who would know. Two weeks before the deadline. It is normal in this community, and submissions are not anonymous, so nothing is lost. Thank them.

## Concurrent work

Name, date of posting, relation: same theorem, weaker, stronger, other technique. Tell the chair by mail if it appeared after your draft. Never compete by dates in the text.

## Own earlier versions

Say what is new with respect to earlier public versions. Reviews from another conference may be mentioned to the chair with clarifications. The call provides for that.

## References

Correct, complete, with the final version where one exists, plus ECCC or arXiv numbers. Theorem numbers as in the cited version: "Theorem 4.2 of [14, v3]". Fabricated ones are the fastest way to lose trust in a setting in which reviewers may use AI assistance for checking references.

```bash
B=refs.bib; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
echo "entries $(grep -cE '^@' "$B")"
awk 'BEGIN{RS="@"} NR>1 {k=$0; sub(/^[^{]*\{/,"",k); sub(/,.*/,"",k); l=tolower($0); if (l !~ /doi *=|eprint *=|url *=|eccc|isbn/) print "no identifier: " k; if (l ~ /manuscript|to appear|personal communication/) print "check status: " k}' "$B"
grep -oiE 'doi *= *[{"][^}"]+' "$B" | sed -E 's/.*[{"]//; s#https?://(dx\.)?doi\.org/##' | sort -u | while read -r d; do c=$(curl -sL -o /dev/null -m 20 -w '%{http_code}' "doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "NOT REGISTERED ($c): $d"; done
```

## Output

```text
[CCC related] bounds table rows <n>, upper bounds included, converted <n>
[Ingredients] <n>, owner and change stated
[Asked] <two people>, answer <x>
[Concurrent] <x, relation> / none · [Chair told] <y/n>
[Own versions] new here <x>
[References] <n>, opened by a person <n>, theorem numbers checked
```

## Reverify each cycle

- Attribution and simultaneous submission rules.
