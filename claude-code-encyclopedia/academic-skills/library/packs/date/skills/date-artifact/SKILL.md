---
name: date-artifact
description: Use when sharing DATE code, flows, or data. The call describes no artifact evaluation, so this covers blind links, confidential kits, and release after the decision. Does not validate results.
---

# DATE artifact

Use this mainly after notification. The DATE 2027 pages describe no artifact evaluation and no badges, and do not mention links in review.

Call: https://www.date-conference.com/call-for-papers

## Before the decision

Two rules limit you: double-blind review, and preprints only after notification. A public repository with the paper's text breaks both. An anonymous link with code only is not forbidden in the text that was read, and not invited either. If you add one, make it anonymous, and expect nobody to open it.

## After

Release what a designer could use next week:

```text
core/       the algorithm, as a library with a small interface
adapters/   for one commercial and one open flow, scripts only, no tool output that licences forbid
bench/      public benchmarks by name and fetch script, generators with seeds
openpdk/    a complete run on an open kit, from RTL to result, one command
expected/   results with tolerance
paper/      scripts that draw each figure from results/
LICENSES    per directory
NOTICE      what is missing and why: kit, cells, tool reports, customer netlists
```

`openpdk/` is what makes it reproducible by a student. If the gain shows only on the confidential node, say so there.

## Do not ship

Kit files, decks, liberty data, extracted netlists from protected IP, licence file paths, tool logs that reveal confidential data, names of customers. They hide in logs and in Tcl:

```bash
grep -RInEi 'confidential|proprietary|/pdk/|\.(lib|lef|db|itf|tluplus|nxtgrd)\b|LM_LICENSE_FILE|CDS_LIC|SNPSLMD|[0-9]{4,5}@[a-z]' . | head -30
find . -type f \( -name '*.log' -o -name '*.rpt' -o -name '*.spef' -o -name '*.gds*' -o -name '*.def' \) | head -30
```

Open each. `.def` and `.spef` files carry cell names and parasitics of the kit.

## Learned models

Weights may encode confidential layouts. If the training data was protected, do not release weights without an answer from the owner. Release the training code and a model trained on open designs.

## Embedded and test

Board files, RTOS version, timing traces, generator of task sets. For security work: traces only of your own keys.

## Make it last

A tagged release with DOI. A continuous run of `openpdk/` in public infrastructure is the best advertisement: people see that it works today. Name an owner after graduation.

## Output

```text
[DATE artifact] review: none / anonymous code-only link
[After] core, adapters, openpdk one command, expected with tolerance
[Confidential] logs, kit, weights, netlists checked
[Missing and why] listed in NOTICE
[Licences] per directory · [DOI] <x> · [Owner] <name>
```

## Reverify each cycle

- Whether artifact evaluation or repository rules have been added.
