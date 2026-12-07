---
name: sc-camera-ready
description: Use after an SC acceptance to produce the final paper by 30 August 2027: de-anonymise, apply shepherd changes, align the AD with the artifact DOI and confirm in-person presentation. Does not decide badges.
---

# SC camera-ready

The final paper is due Monday 30 August 2027. Accepted papers are listed in the SC schedule and archived in the ACM Digital Library and IEEE Xplore, and the publication includes the Artifact Description appendices. The pages read on 2026-12-07 do not give final formatting instructions, rights forms or an open access charge. Wait for the proceedings chairs' message and do not guess them from another year.

Proceedings page: https://sc27.supercomputing.org/program/proceedings-archives/

## Presentation condition

For inclusion in the proceedings the paper has to be presented in person at the conference, otherwise it is removed. At least one author registers for the Technical Program. Decide the speaker and begin any visa process in July, not October.

## Changes to make

1. Authors, affiliations, funding and acknowledgments go in. Keep the AI disclosure and its section citations.
2. Anonymous references become real ones.
3. Remove the `review` option so line numbers vanish; check that page breaks still fit.
4. Apply shepherd items and rebuttal promises, one by one.
5. Replace review-time links with the archived DOI.
6. Add supplemental material if you have it; the call mentions proofs, videos and images.

## Order against the artifact

The freeze is 25 August, five days before the paper. So the DOI is known when you finish the text. Cite that DOI, and make sure the paper's numbers come from the code version it points to. If evaluators found that a figure does not match, fix the figure or the claim now.

## Check the promise list

```bash
F=final.pdf
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t missing"; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F"; exit 1; }
t=$(pdftotext "$F" -)
echo "$t" | grep -niE 'anonymous|omitted (for|due to) .*review' && echo "ANONYMITY LEFTOVER"
echo "$t" | grep -qE '10\.5281|zenodo|figshare|doi\.org' || echo "LOOK: no artifact DOI in text"
echo "$t" | grep -nE 'XXXXXXX|Conference acronym|Woodstock' && echo "TEMPLATE PLACEHOLDER"
```

## Output

```text
[Final] ready / blocked by <items>
[Shepherd items] <done>/<total>
[Artifact DOI] <id> matches figures: yes/no
[Presenter] <name>, registered, travel confirmed
```

## Reverify each cycle

- Final deadline, publisher steps, presence rule.
