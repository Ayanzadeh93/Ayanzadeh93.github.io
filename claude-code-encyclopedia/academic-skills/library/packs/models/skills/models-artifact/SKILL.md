---
name: models-artifact
description: Use when preparing a MODELS artifact after acceptance for ACM badges, working from the 2026 artifact evaluation rules until the 2027 call appears. Does not cover paper submission.
---

# MODELS artifact

## Status for 2027

The 2027 research call says authors of accepted papers will be invited to submit artifacts such as software, datasets and proofs; that taking part is optional and does not affect acceptance; and that passing artifacts receive a seal of approval attached to the paper. The 2027 artifact page was not published on 2026-12-07. Everything below with numbers or file names is from MODELS 2026, to be checked against the new call.

2026 page: https://conf.researchr.org/track/models-2026/models-2026-artifact-evaluation

## 2026 badges

MODELS 2026 followed ACM Artifact Review and Badging version 1.1.

| Badge | Meaning in brief |
|---|---|
| Artifact Evaluated, Functional | Documented, consistent, complete, exercisable, with evidence of verification and validation |
| Artifact Evaluated, Reusable | Significantly beyond minimal function; carefully documented and structured for reuse |
| Artifacts Available | Placed in a publicly accessible archival repository with DOI or stable link |

Results Validated badges could not be claimed through the process, since they require later independent studies. Evaluated badges did not require public release, only access for reviewers.

## 2026 required files

For any badge, a zip with a README describing contents and how to obtain the artifact, a STATUS file naming the badges sought and why, and a copy of the accepted paper. Functional added a README explaining how to run it and repeat the results. Available added a LICENSE file with an open licence, and permanent public storage with a DOI.

## 2026 process and dates

At least two committee members per artifact. A kick-the-tires phase caught setup failures and let authors fix them, then the assessment followed. Submission closed 26 June, the kick-the-tires response was 15 July, notification 27 July 2026. The page described the aim as constructive, with rejection when an artifact could not be brought to quality in time, did not match the results, or lacked relevance.

## Preparing now

```text
artifact.zip
  README.md     purpose, contents, setup, reproduce table by table
  STATUS.md     badges requested and the reason for each
  LICENSE       open licence for code, data licence for models
  paper.pdf     added after acceptance
  vm-or-docker/ preconfigured modeling environment
  models/       corpus and manifest
```

For modeling tools a container or virtual machine with the platform already configured saves reviewers the plug-in installation, which is the usual point of failure.

## Smoke test

Give the zip to someone without your workstation. They should open a model, run the transformation or analysis once and see the expected output within the first quarter hour. That target is advice, not a rule.

```bash
Z=artifact.zip
unzip -tq "$Z" >/dev/null 2>&1 || { echo "STOP: cannot read $Z"; exit 1; }
for f in README STATUS LICENSE; do unzip -Z1 "$Z" | grep -qiE "(^|/)$f(\.[a-z]+)?$" || echo "missing $f"; done
```

## Output

```text
[Rules used] 2027 call / 2026 as placeholder
[Badges] <>
[Environment] container / VM / manual
[Smoke test] passed by <who> / not yet
```

## Reverify each cycle

- 2027 artifact call, badge policy, dates.
