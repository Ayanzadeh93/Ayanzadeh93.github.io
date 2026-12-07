---
name: eurosp-reproducibility
description: Use when deciding what code, data and instruments to release for EuroS&P, writing the Data Availability statement and justifying anything withheld. Does not give legal advice.
---

# EuroS&P reproducibility

## The default is open

The call's expectation is that code, data and other materials needed to reproduce the work in an accepted paper, survey instruments included, will be released publicly under an open source licence. It recognises reasons not to: malware samples, protected data from human subjects, proprietary data under agreements that forbid publication.

## Consequence

Submissions are encouraged to include a clear Data Availability statement. If reproducibility is needed for significant contributions and the authors neither explain it nor share, a paper failing these commitments may be removed from the conference. Promise only what you can deliver by publication.

## Statement forms

| Case | Wording pattern |
|---|---|
| All open | what, where, licence, version |
| Gated | who may obtain it, how to ask, who decides, how long it stays available |
| Partial | list what is out, why, and what substitute is given |
| Nothing | the specific barrier and what a reader can still verify |

"Gated" is often right for exploit code or sensitive datasets, but only with a named process that exists.

## Anonymous hosting during review

The call requires anonymous services for anything hosted and explicitly excludes GitHub, because it may reveal authors, and Google Drive, because it may reveal reviewers. It encourages services such as Anonymous GitHub: https://anonymous.4open.science/

Check your paper for the forbidden hosts:

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext paper.pdf - >/dev/null 2>&1 || { echo "STOP: cannot read paper.pdf"; exit 1; }
pdftotext paper.pdf - | grep -niE 'github\.com|drive\.google|docs\.google|dropbox' || echo "no excluded or risky host found"
```

A link to a third-party baseline on GitHub is a citation, not your hosting; read each hit.

## Reproducing security results

Targets get patched. Record versions, firmware, configuration and date, and keep a disk or container image of the vulnerable state where licensing allows. Say which results depend on a live service that no one can recreate.

## Seeds and variance

For learned components fix seeds, report several runs, and release the trained weights if the claim depends on them and release is safe.

## Output

```text
[Statement] open / gated / partial / none
[Withheld] <item: reason: substitute>
[Hosting] anonymous service / violation
[Frozen environment] image or versions recorded
```

## Reverify each cycle

- Open science text and hosting exclusions.
