---
name: oopsla-artifact
description: Use when writing an OOPSLA Data-Availability Statement or packaging an artifact for evaluation. Covers eligibility by decision, the three badges, packaging, and single-blind evaluation. Does not change the paper's claims.
---

# OOPSLA artifact

Use this twice: for the statement before upload, and for the package after the decision.

Artifact call: https://2027.splashcon.org/track/splash-2027-artifact-evaluation

## The statement, before upload

The initial submission needs a section titled Data-Availability Statement just before the references. It does not count toward the page limit. One paragraph usually does it: whether an artifact exists, what it is, its limits, and whether you will submit it for evaluation. Link anonymized previews if they help. Reviewers need not follow them.

No artifact is acceptable. Silence is not. If the paper's claims suggest there ought to be one, the call says the absence of an explanation can be cause for rejection. A promise counts too: accepted papers that promised an artifact and provide none will be asked why.

## Who may submit

| Decision | Artifact this round |
|---|---|
| Accept | Yes |
| Minor revision | Yes, invited even before the revision is decided |
| Major revision | No. Wait until the paper reaches accept or minor revision |

The artifact outcome does not affect the paper. An artifact can be rejected for packaging while the paper is published.

## The badges

- **Available.** Archived with a DOI. The publisher awards it, not the committee, and it needs no evaluation.
- **Functional.** Documented, consistent with the paper, complete, exercisable.
- **Reusable.** Functional, and explained, documented, and packaged so others can extend it. A paper gets one of these two.
- **Results Reproduced.** The committee repeats all the main claims, allowing for justified deviations.

Paper proofs are not reviewed as artifacts. Mechanized proofs are. Follow the proof-artifact guidelines the page links, and explain how the code encodes the paper's definitions.

## Package it

Evaluation is single blind, so do not anonymize. Protect the reviewers instead: no telemetry or analytics, and if logging cannot be removed, do not look at it. Put any warning at the top.

Submit a stable address with a DOI. Zenodo is recommended because you can upload new versions during review. A virtual machine or a Docker image is recommended but not required. Plain source is fine for one language and few dependencies, if you tested the steps on a clean machine. For Docker, build for several platforms and document the build. The page recommends VirtualBox 7.2 or later. For more than about 8 vCPUs or 8 GB, consider anonymous remote access, and write to the chairs about Cloudlab. Pre-download, pre-build, and pre-generate everything. Use .zip, .tgz, or .tbz2, and open document formats.

The README needs: download, installation, and a sanity test; evaluation steps; every significant claim and how it shows up; how to reuse it; and the file layout.

## Failures

| Finding | Result | Fix |
|---|---|---|
| Steps never tried on a clean machine | Fails in the kick-the-tires phase | Run them verbatim on a fresh VM |
| A build that fetches packages at review time | Breaks when a mirror moves | Put them in the image |
| A claim missing from the README | Cannot be reproduced on purpose | Add the row from the ledger |
| A compared system left out | The comparison cannot be checked | Include it when you made its numbers |

## Output

```text
[OOPSLA artifact] statement / package
[Eligible this round] yes/no (<decision>)
[Badges sought] <list>
[Clean-machine run] <date, machine, minutes>
[Claims covered] <n of n> · deviations: <claim: reason>
[DOI] <address or not yet>
```

## Reverify each cycle

- The submission link and dates. On 29 November 2026 the page still said the link was coming soon.
- The badge names and the publisher's rules for Available.
