---
name: fpga-artifact
description: Use when deciding on or preparing FPGA artifact evaluation. Separates the 2027 call from a stale FPGA 2024 page and covers hardware, tool licences, and blinding. Does not audit the paper.
---

# FPGA artifact

Use this twice: when the form asks "artifacts?", and after acceptance.

Call: https://www.isfpga.org/call-for-papers/

## Two pages, one current

The 2027 call says: artifacts are optional, give no preference in review, are evaluated separately, and lead to ACM badges. At submission all authors must say whether there will be artifacts and, if so, describe their nature. Links in the paper must be blinded.

The linked evaluation page, https://isfpga.org/artifact-evaluation/, still described FPGA 2024 on 29 November 2026: a Google form and a deadline of 10 December 2023. Do not use either. Its explanations are useful background. One of them differs from the 2027 call, in that it tells authors not to put repository links in the paper, and that papers which do are not eligible for evaluation. Ask the chairs which rule holds this year: artifactevaluationchair@isfpga.org.

Answer "yes" on the form only with a description you can stand behind: "RTL, testbenches, build scripts for two parts, host code, reports, and bitstreams."

## Badges as described on the 2024 page

Available (public, licensed, permanent identifier), Functional, Reusable, and Replicated or Validated. For Available: software under an OSI-approved licence, hardware meeting the Open Source Hardware Definition, and data with a stable identifier such as a DOI. Results that depend on your own closed parts are ineligible for some badges. Commercial tools and devices are described, not supplied. Confirm these in the current year.

## An artifact without your board

| Tier | Evaluator needs | Shows |
|---|---|---|
| Reports | A browser | Tables regenerate from saved reports |
| Simulation | An open simulator | Function, cycle counts |
| Build | Vendor tool, licence, hours | Area and timing |
| Board | The card | Throughput and power |

Provide the first two always. For the third give expected hours and memory, and the free-licence device if one works. For the fourth offer a login to your machine, arranged through the chairs.

Expect seeds to differ across hosts. State a tolerance: "LUT within 1%, clock within 5%, ranking unchanged."

## Contents

Sources, constraints, scripts that run without a GUI, tool and IP versions, golden vectors, saved reports, the parser, and a map from paper table to command. Do not include generated vendor IP you may not redistribute. Include the script that generates it.

## Pitfalls

- Absolute paths in Tcl.
- IP locked to a newer tool.
- Encrypted netlists that need your licence.
- A bitstream with no source, and no note saying why.
- Board files from a vendor site that moved.

## Output

```text
[FPGA artifact] declared at submission: yes/no, description <text>
[Rules from] chairs on <date> / 2027 page / unknown
[Tiers] reports <ok> · simulation <ok> · build <hours> · board <access>
[Tolerance] <stated>
[Licences] code <x>, hardware <x>, data <x>, DOI <x>
[Closed, own] <parts> -> badge effect
```

## Reverify each cycle

- The evaluation page: which year is at the top, its form, and its deadline.
