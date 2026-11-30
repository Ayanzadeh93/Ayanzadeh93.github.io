---
name: conext-related-work
description: Use when comparing with prior networking work for CoNEXT and preparing references that will be machine-checked. Covers refutations and self-citation. Does not choose experiments.
---

# CoNEXT related work

Use this for comparison, citations, and the `.bbl`.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## References are evidence now

From 2027 authors submit the bibliography source so that entries can be checked for being fabricated or incorrect. Audit before upload:

1. Open each reference. Not the search result, the paper.
2. Copy authors, title, venue, and year from the publisher.
3. Check that the sentence citing it is true of it.
4. RFCs: number, title, date, and status. Cite the one in force, or say that you mean the older one.
5. Internet drafts expire. Give the version.
6. Vendor pages and dashboards: access date, and an archived copy.

```bash
# Entries with no DOI and no URL: open these by hand first.
awk 'BEGIN{RS=""} /\\bibitem/ && !/doi|http/ {print; print "----"}' paper.bbl | head -80
# Cited twice under two keys.
grep -oE 'doi\.org/[^ }]+' paper.bbl | sort | uniq -d
```

## Compare by mechanism and place

Group earlier work by where it acts: end host, edge, switch, controller, provider. Within a group compare what it must know about the path, its state per flow, how it fails, and whether partial deployment helps. A paragraph that lists twelve congestion controls and concludes that none does what yours does is not a comparison.

Include standards and code. Sometimes the closest work is an RFC, an IETF draft, or a kernel patch, and reviewers know it.

## When you refute

Refutations are welcome. Do it so that the earlier authors could read it calmly:

1. Reproduce their result in their setting first. Report how close you came.
2. Change one factor.
3. Say which of their claims survives.
4. Write to them, through the chairs if anonymity is in the way, or state that you could not.

## Your own work

Refer to it like anyone else's. Do not add references to outside repositories or technical reports that identify you or your institution. You may say the code will be available.

A version on a server that is not peer-reviewed is acceptable. Do not advertise it on popular mailing lists or social media in review.

## Datasets have authors too

Cite the dataset, its collection dates, and its terms. If the owner's terms require a sentence, use it.

## Output

```text
[CoNEXT related work] groups: <host/edge/switch/controller/provider>
[Closest] <paper, RFC, or patch> -> difference in mechanism
[References opened] <n of n> · [Fixed] <n>
[RFC status checked] <list>
[Refuted claim] <paper: claim> reproduced within <x>
[Identity risk] <reference or none>
```

## Reverify each cycle

- The `.bbl` requirement and how checks are used.
- Whether reports or repositories may be cited in review.
