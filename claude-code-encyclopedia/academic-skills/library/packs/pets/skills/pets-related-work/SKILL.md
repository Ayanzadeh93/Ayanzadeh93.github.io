---
name: pets-related-work
description: Use when comparing PoPETs work by threat model, guarantee, and deployment, citing own work in third person, and carrying prior reviews from any venue. Protects against invented references. Does not evaluate.
---

# PETS related work

Use this for the section and for the submission form.

Authors: https://petsymposium.org/authors-2027.php

## Compare what is promised to whom

Privacy systems differ mostly in assumptions. Comparing speed across different assumptions is the typical error. First column: what must be true.

| Work | Trusts | Hides from | Leaks | Cost to user | Deployed |
|---|---|---|---|---|---|
| <mixnet> | one honest hop in three | global observer | volume per day | 4 s delay | pilot |
| <enclave> | one vendor | operator | access pattern | none | yes |
| <MPC> | two of three not colluding | each server | result | 2 MB | no |
| ours | | | | | |

Two systems with the same first three columns are rivals, and need measurement. With different ones, argue which assumption is tenable in the application of page 1.

## Attacks

A defence is compared with the strongest known attack **adapted to it**. An attack is compared with defences as deployed, at their settings. State which published attacks you did not try and why.

## Beyond computer science

If the paper speaks about consent, harm, surveillance, or compliance, there is literature in law, sociology, science studies, economics. Two wrong sentences about the GDPR cost more than none. Ask someone, and cite the article, guideline, or decision and not a blog.

Twenty-seven years of PETS: look through the proceedings. They are open. Reviewers wrote them.

## Own work

Third person. Do not omit. An extended version of published work is **not** accepted: each submission stands on its own in originality. Earlier published versions are treated and cited as third-party work. In doubt about a workshop paper, ask the editors before submission.

## Preprints

Posting while under review is not forbidden and is **discouraged**. Alternatives named: direct sharing, or a restricted record in an archive.

## Prior reviews, from anywhere

New for 2027: if the paper was rejected at **any** venue with reviews, these must be attached. For a PoPETs resubmission a PDF summary of changes is required. For others a summary is encouraged. Write two paragraphs of main changes, then point by point on the meta-review, then other points, then what you disagree with and why. Reviewers read it first. Anonymous.

## References

Hallucinated references are a ground for desk rejection, and the instructions warn to be extremely careful with AI for bibliographies. Open each. Compare with the publisher's record:

```bash
B=main.bib; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
grep -cE '^@' "$B" | sed 's/^/entries: /'
awk 'BEGIN{RS="@";IGNORECASE=1} NR>1 && tolower($0) !~ /doi *=|url *=|eprint *=/ {split($0,a,/[,\n]/); print "no identifier: " a[1]}' "$B"
grep -oiE 'doi *= *[{"][^}"]+' "$B" | sed -E 's/.*[{"]//; s#https?://(dx\.)?doi\.org/##' | sort -u | while read -r d; do
  c=$(curl -sL -o /dev/null -m 20 -w '%{http_code}' "doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "NOT REGISTERED ($c): $d"; done
```

## Output

```text
[PETS related] table by trust and leak, rivals <n> measured, others argued
[Attacks tried / not tried] <n / n, reasons>
[Law and social literature] checked by <who>
[Own work] third person, not an extension
[Prior reviews] attached <venues>, summary of changes <pages>
[References] opened <n of n>, unregistered <none>
```

## Reverify each cycle

- The rule on reviews from other venues and on extensions.
