---
name: ipdps-camera-ready
description: Use after IPDPS acceptance to prepare the IEEE final version with the Artifact Description appendix, de-anonymised text and complete references, plus presentation commitments. Does not file copyright.
---

# IPDPS camera-ready

For 2027 the camera-ready is due 20 February 2027, about eighteen days after final decisions on 2 February. Papers accepted in the first round learn on 18 December and have longer.

## What must happen

1. Add authors, affiliations, funding and the full acknowledgements, keeping any AI text disclosure.
2. Add the AD appendix if the paper has computational results, or confirm the exemption the co-chairs granted.
3. Add the AE appendix if you chose to.
4. Apply promised changes from response or cover letter.
5. Check that references still list all authors and carry DOIs or links.
6. Follow the publisher steps in the instructions you receive.

The pages read on 2026-12-07 do not describe the IEEE PDF check, copyright transfer, page limit of the final version, extra page fees or registration conditions. Do not infer them.

## The AD in the final file

Use the sample template linked from the reproducibility page, or whatever newer one the committee sends. Keep it factual: contributions, artifacts, which figure each supports, environment, inputs, steps and expected time. State plainly which results are not expected to reproduce.

## Last verification

```bash
F=final.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t missing"; exit 1; }; done
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F"; exit 1; }
txt=$(pdftotext "$F" -)
echo "$txt" | grep -niE 'anonymous|blinded|omitted for review' && echo "LEFTOVER from review"
echo "$txt" | grep -qiE 'artifact description|A ?RTIFACT D ?ESCRIPTION' || echo "AD appendix not found (fine only with exemption or no computational results)"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "EMBED: "$1}'
```

## Changes beyond the reviews

Fix errors you find, and tell the program chairs if a number in a headline claim changes. Do not enlarge the claims.

## Presenting is required

Authors of accepted papers must present in person in Seattle. Pick the presenter now, apply for a visa immediately if needed, and request an invitation letter once registered.

## Open-source opt-in

If you want the Best Open-Source Contribution award, use the link on Linklings and prepare the artifact description for its committee; no date for this was on the pages read.

## Output

```text
[Final] ready / blocked: <items>
[AD] included / exempt / not applicable
[Rebuttal promises] <done>/<total>
[Presenter] <name>, visa <state>
```

## Reverify each cycle

- Camera-ready date, publisher instructions, AD rules.
