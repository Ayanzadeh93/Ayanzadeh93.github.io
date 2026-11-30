---
name: cidr-reproducibility
description: Use when keeping evidence behind a CIDR argument checkable: prototypes, price tables, incident notes, and judgments. Prepares for an expanded final version. Does not release code.
---

# CIDR reproducibility

Use this lightly and early. A vision paper has little data, so what there is must be findable when somebody at dinner asks.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## A folder per claim

For each sentence with a number or a fact:

```text
claim-03/
  sentence.txt      the sentence as printed
  kind.txt          measured | computed | reported | believed
  source/           raw output, price page saved as PDF with date, ticket export, mail
  how.md            ten lines: what was run or read, by whom, when
  doubt.md          the strongest reason it may be wrong
```

Ten such folders cover a CIDR paper. `doubt.md` is the file you will use most: it is the question period.

## Prices and products

Save pages the day you use them. Record region, currency, tier, discounts ignored. Product versions and dates for "system X cannot do Y", with the statement that failed and its message. Vendors ship. By January your sentence may be false. Recheck before camera-ready and before the talk.

```bash
mkdir -p claim-07/source && curl -sL "$URL" -o "claim-07/source/page-$(date +%F).html" && sha256sum claim-07/source/* > claim-07/source/SHA256
```

## Prototype

Commit, machine, command, data, time. Also a note on what was hard-coded. A prototype without this note gets cited as a system.

## Judgments

If you read and classified (issues, queries, papers): the list, the codebook, both people's labels, the disagreements. Keep identifiers so that another group can extend it.

## Incidents

Dates, systems, effects, and who may be named. Permission in writing from the employer. Remove customers. Some organizations allow numbers only in relative form. Record the absolute ones safely anyway.

## For the final version

The final paper has no page limit and can be significantly expanded. The folders tell you what can grow: claims with rich `source/` become sections. Claims with a thin one stay sentences or leave.

## When you change your mind

Between August and January you may. Write the date and reason in `doubt.md`, and change the paper. Few things impress this audience more than "since submitting we learned that".

## Output

```text
[CIDR record] claims <n>, folders complete <n>
[Kinds] measured <n>, computed <n>, reported <n>, believed <n>
[Prices and products] saved <date>, rechecked <date>
[Prototype] hard-coded: <list>
[Permissions] incidents cleared <n of n>
[Changed since submission] <claim -> new>
```

## Reverify each cycle

- Product and price claims, twice: before the final version and before the talk.
