---
name: iccad-reproducibility
description: Use when recording EDA tool versions, scripts, seeds, constraints and licensed-library limits so ICCAD tables can be rebuilt after review. Does not publish code.
---

# ICCAD reproducibility

The 2026 pages read describe no artifact appendix or evaluation. Reproducibility is still your own problem: a rebuttal in June may ask for a number you produced in March.

## Version everything that moves a result

```text
tools      name, release, patch level
scripts    synthesis, place, route, signoff Tcl in version control
constraints  SDC, floorplan, power intent
library    PDK and standard cell release (record, do not redistribute)
code       commit, build flags
random     seeds for placer, partitioner, training
machine    CPU, cores used, memory
```

## Capture automatically

```bash
OUT=run_$(date +%Y%m%d_%H%M%S); mkdir -p "$OUT"
for t in yosys openroad verilator abc; do
  p=$(command -v $t) && echo "$t $p" >> "$OUT/tools.txt"
done
[ -s "$OUT/tools.txt" ] || echo "none of the listed tools on PATH; add yours by hand" > "$OUT/tools.txt"
git rev-parse HEAD > "$OUT/commit.txt" 2>/dev/null || echo "NOT A GIT TREE" > "$OUT/commit.txt"
find . -maxdepth 2 \( -name '*.tcl' -o -name '*.sdc' \) -exec cp {} "$OUT"/ \;
ls "$OUT"
```

Add the commercial tool version banners from your own logs.

## Tool nondeterminism

Multithreaded placement and routing may differ between runs. Run a sample of designs several times, report the spread, and fix thread counts. If your gain is inside that spread, it is not yet a result.

## What cannot be shared

Foundry kits, commercial libraries and vendor tool reports often carry confidentiality terms. Keep an open version of the flow on a public kit if possible, so the method can be checked by others even though your headline node cannot. Ask your legal or licence contact what may appear in a paper, including layout images.

## One command per table

Each table and plot comes from a script that reads logs. Hand-copied numbers are where a post-synthesis value ends up in a post-route column.

## Snapshot at submission

Tag the repository, archive logs and the exact PDF. The camera-ready may not change results, so what you submit is what you will have to stand behind in print.

## Failure cases

- A tool server upgrade between baseline runs and your runs.
- Constraints edited for one hard design and not for the baseline.
- A seed chosen after looking at results.

## Output

```text
[Tag] <name> matches submitted PDF: yes/no
[Rerun spread] <metric, percent>
[Open flow] available / not possible: <reason>
[Tables scripted] <n>/<n>
```

## Reverify each cycle

- Whether the new call adds artifact or data requirements.
