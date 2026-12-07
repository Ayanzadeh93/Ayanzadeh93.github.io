---
name: iccad-artifact
description: Use when preparing the open-source release that an ICCAD paper promised: blind during review, public with the camera-ready, usable on open flows. No badge process was described. Does not certify.
---

# ICCAD artifact

## What the 2026 call says

Research papers with open-source software are highly encouraged, with the software made publicly available (GitHub or similar) with the camera-ready if accepted. The pages read on 2026-12-07 describe no artifact committee, badge or evaluation. Do not claim or print one.

## Release timeline

| When | Action |
|---|---|
| Before submission | Licence check, clean the code, decide what is releasable |
| Review | No direct link to non-anonymised code |
| After notification | Public repository, tag matching the paper |
| Camera-ready | Link in the paper, if reviewers asked for it or the chairs permit it as an allowed change |

The camera-ready rules allow names, error corrections and reviewer-requested changes only. If you want a URL added, and the submitted text did not announce a release, ask the program chairs.

## What an EDA user needs

- One example design that runs on an open kit or without a kit at all.
- Input and output formats named (Verilog subset, LEF/DEF, Liberty, AIGER) with their limitations.
- A container or exact build instructions.
- Expected QoR for the example with a tolerance.
- A statement of which paper tables cannot be reproduced without licensed tools or libraries.

## Smoke test

```bash
#!/usr/bin/env bash
set -euo pipefail
BIN=./build/mytool; IN=examples/tiny.v; REF=examples/tiny.expected
for f in "$BIN" "$IN" "$REF"; do [ -e "$f" ] || { echo "STOP: missing $f"; exit 1; }; done
"$BIN" "$IN" --report out.rpt
diff <(grep '^gates:' out.rpt) "$REF" && echo "PASS" || { echo "FAIL: gate count differs"; exit 1; }
```

Names are placeholders for your tool.

## Do not ship what you do not own

Standard cell libraries, PDK files, vendor IP, netlists from partners and licensed benchmarks usually cannot be redistributed. Provide fetch instructions or a conversion script instead.

## Models and data

For learned methods publish weights, the data generator or dataset with its licence, the split by design family, and prompts for LLM flows. If a hosted model was used, record that exact behaviour may not be repeatable.

## After release

Reply to the first issues. A tool that a second group managed to run is the best argument you will have in the follow-up paper.

## Output

```text
[Release] public URL <x> / not releasable: <reason>
[Example] runs on open kit: yes/no
[Excluded files] <list>
[Paper mentions release] <sentence>
```

## Reverify each cycle

- Open-source wording, any new artifact process.
