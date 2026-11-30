---
name: fpga-camera-ready
description: Use after FPGA acceptance to unblind, complete promised edits, and publish with ACM. Covers long, short, and poster outcomes and the TRETS invitation. Does not redo experiments.
---

# FPGA camera-ready

Use this from notification. The 2027 page gives 30 December 2026 for camera-ready, moved from 15 December. It falls between holidays: ask co-authors and funders for approvals in the first week.

Call: https://www.isfpga.org/call-for-papers/

## Unblind completely

1. Authors and affiliations, in the submitted list and order. It became final at submission.
2. Every "Removed for blind review" becomes a full reference.
3. Grants, contract numbers, and government markings. Release approval can take weeks, so request it at once.
4. Real names for shells, boards, overlays, and clusters.
5. The blind repository link becomes a permanent one. Anonymous mirrors expire.
6. Screenshots can return to normal, with secrets still out.

```bash
pdftotext final.pdf - | grep -nEi 'blind review|anonymous|4open\.science|withheld|omitted for' || echo "unblinded"
```

## Edits

Make rebuttal promises first, each with its place. Update numbers only from builds that reviewers saw or asked about. If you found an error, tell the program chair before changing a main result.

State in captions: stage, part, seeds, rule. If a tool update changed results since, keep the reviewed version and note the tool build.

## ACM

- Open access. In 2027: no charge if an ACM Open institution covers it, otherwise $500 for ACM or SIG members and $750 for non-members. Waivers are described as rare.
- ORCID for every author.
- Rights form, figure permissions (vendor floorplans and die photos need them), descriptions for figures.
- Human participants policy if engineers took part in a study.

## Presence

At least one author of each accepted submission presents, or it is not included in the ACM library. Accommodation is made for documented visa issues, so send documents early and not in March.

## After

Best paper candidates are invited to extend their work for a special issue of TRETS. Note now what you would add, as an extension needs new material.

For artifacts see `fpga-artifact`. The evaluation starts after acceptance, with its own date.

## Output

```text
[FPGA camera-ready] outcome long/short/poster · due <date>
[Unblinded] authors, citations, grants, names, repository: <ok or pending>
[Release approval] requested <date>, granted <date>
[Promises] <done of total>
[Numbers changed] none / <list, chair told>
[Fee] ACM Open / $<x> / waiver · ORCID <n of n>
[Presenter] <name>, visa <state>
```

## Reverify each cycle

- Date, fee, presentation rule, and the poster format.
