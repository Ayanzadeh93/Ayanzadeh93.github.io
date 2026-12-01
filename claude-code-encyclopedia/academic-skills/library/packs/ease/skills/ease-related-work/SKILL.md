---
name: ease-related-work
description: Use when building EASE background from systematic search, comparable evidence, theory, and replications, with verifiable references in two pages and own work anonymous. Does not conduct a review.
---

# EASE related work

Use this for the background of a primary study. A secondary study has a protocol of its own.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## Search like the community you write for

People who do systematic reviews will read it. Spend an afternoon on a small documented search: string, sources, date, hits, kept. Snowball backward and forward from three papers. Put the log in the package and a sentence in the paper. "To the best of our knowledge" then has a footing.

## Evidence table

| Study | Question | Method, context | n | Effect or theme | Quality issue | Agrees with us? |
|---|---|---|---|---|---|---|

Not a list of topics. The last column is filled after the results and is reported in the discussion, also when the answer is no. If there is a meta-analysis, place your effect in it.

## Theory

Where does the expected effect come from? Name the theory, its origin discipline, the constructs, and how they are operationalized. Check in the original. Cognitive load, flow, technical debt, psychological safety are used loosely in software engineering. A wrong use is noticed here.

No theory is an option. Then say exploratory.

## Replication

State type (exact, differentiated, conceptual; same team or other), what was kept and changed and why, contact with original authors, and how agreement is judged: not by significance alone, but by intervals or a predefined criterion. Vocabulary differs between authors: cite whose definitions.

## Instruments

Every scale: origin, validation in which population, language, changes. Homemade items: say so, with pilot.

## Grey literature

Blogs and talks count in multivocal work, with criteria for quality and archived copies.

## Own work

Third person. References have two pages. Choose primary evidence over mention of mention.

```bash
B=refs.bib; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
echo "entries $(grep -cE '^@' "$B")"
awk 'BEGIN{RS="@"} NR>1 {k=$0; sub(/^[^{]*\{/,"",k); sub(/,.*/,"",k); l=tolower($0); if (l !~ /doi *=|isbn|url *=|eprint/) print "no identifier: " k; if (l ~ /url *=/ && l !~ /doi *=/ && l !~ /archive\.(org|ph)|urldate|note *=.*accessed/) print "web without archive or access date: " k}' "$B"
grep -oiE 'doi *= *[{"][^}"]+' "$B" | sed -E 's/.*[{"]//; s#https?://(dx\.)?doi\.org/##' | sort -u | while read -r d; do c=$(curl -sL -o /dev/null -m 20 -w '%{http_code}' "doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "NOT REGISTERED ($c): $d"; done
```

Retractions: check the studies you rely on.

## Output

```text
[EASE related] search log: string, sources, date, hits <n>, kept <n>
[Evidence table] rows <n>, disagreeing <n, discussed>
[Theory] <x, original read> / exploratory
[Replication] type <x>, agreement criterion <x> / no
[Instruments] validated <n>, homemade <n, piloted>
[References] <n>, pages <n>/2, opened <n>
```

## Reverify each cycle

- Reference pages and definitions used by the community.
