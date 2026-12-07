---
name: ipdps-reproducibility
description: Use when keeping the records behind IPDPS results so the post-acceptance Artifact Description appendix can be written, including proprietary or unshareable cases. Does not write the appendix.
---

# IPDPS reproducibility

## The obligation arrives after acceptance

Accepted papers that contain computational results must include an Artifact Description (AD) appendix in the final version. An Artifact Evaluation (AE) appendix is strongly encouraged. Authors agree to these terms on the submission form, which means the commitment is made in October for a document written in February.

Initiative page: https://www.ipdps.org/ipdps2027/2027-reproducibility-initiative.html

## What to keep from the first run

```text
for every figure and table:
  command line and configuration file
  code commit, and whether the tree was clean
  compiler, library and driver versions
  system: nodes, processor, accelerator, interconnect
  input file with checksum, or generator and seed
  raw output, and the script that turns it into the plot
```

## A manifest you can generate

```bash
D=results
[ -d "$D" ] || { echo "STOP: no $D directory"; exit 1; }
command -v shasum >/dev/null || { echo "STOP: shasum missing"; exit 1; }
find "$D" -type f ! -name MANIFEST.sha -exec shasum -a 256 {} + | sort -k2 > "$D/MANIFEST.sha"
echo "$(wc -l < "$D/MANIFEST.sha") files recorded"
```

Commit the manifest with the paper source. When a figure is regenerated, a changed hash tells you which raw data moved.

## Mark what will not reproduce

The call lets authors say which results are likely to be reproducible and which may not be. Use that honestly. A result from a one-time full-system reservation is not repeatable by anyone; say so, and provide a smaller configuration that shows the same trend if one exists.

## When you cannot share

| Situation | What the initiative page describes |
|---|---|
| Code closed, other facts shareable | Preferred: still write the AD, entering N/A or N/A (proprietary) where an identifier would go |
| Nothing can be disclosed | Ask the program co-chairs for an exemption, with a detailed explanation entered in the submission system |

The explanation given for an exemption is not part of the published appendix. Ask early; legal review takes longer than the camera-ready window.

## Deterministic where possible

Fix seeds, record reduction order if floating-point results differ run to run, and pin threads. State when bitwise equality is not expected and what tolerance is.

## Test the story before acceptance

Ask a colleague who did not write the code to regenerate one small figure from your notes. Time it. The gaps they find are the sentences your AD needs.

## Do not put it in the submission

No appendix is allowed at submission, so the AD is prepared on the side and added only after acceptance.

## Output

```text
[Figures traceable] <n>/<n>
[Shareable] all / partial / none (exemption requested?)
[Not reproducible] <results and reason>
[Cold rerun by colleague] done <minutes> / not done
```

## Reverify each cycle

- AD and AE status, exemption route, template link.
