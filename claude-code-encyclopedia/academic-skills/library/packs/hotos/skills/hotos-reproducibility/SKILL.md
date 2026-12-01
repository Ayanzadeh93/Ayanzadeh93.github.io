---
name: hotos-reproducibility
description: Use when keeping the few numbers, sources, and drafts behind a HotOS paper so that a claim made in the room can be supported months later. Does not package.
---

# HotOS reproducibility

Use this lightly: one folder, one page.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## The claims file

A table with a row for each factual sentence in the paper:

| Sentence | Kind | Source or command | Date | Uncertainty |
|---|---|---|---|---|
| "servers idle at 40%" | citation | [12], Fig. 4, 2021 trace | | fleet of one company |
| "a fault costs 1.1 µs" | measured | `bench/fault.sh` | 12 Dec | 10% between reboots |
| "people do not read logs" | opinion | us | | say so in text |

The third kind is allowed in this venue if it is marked as such. Most embarrassment at workshops comes from an opinion in the dress of a fact.

## The folder

```bash
D=claims; mkdir -p "$D"
{ date -u +%F; uname -srm; (lscpu 2>/dev/null || sysctl -n machdep.cpu.brand_string 2>/dev/null) | grep -iE 'model name|cpu\(s\):|apple|intel|amd' | head -3
  git rev-parse HEAD 2>/dev/null || echo "no git"; git status --porcelain 2>/dev/null | head -5; } > "$D/machine.txt"
for f in bench/*.sh; do [ -f "$f" ] || { echo "LOOK: no bench scripts"; break; }; b=$(basename "$f" .sh); bash "$f" > "$D/$b.out" 2>&1; echo "$b exit $?"; done
test -s "$D/claims.tsv" && echo "claims: $(wc -l < "$D/claims.tsv" | tr -d ' ')" || echo "LOOK: write $D/claims.tsv"
ls "$D"
```

Run it once before submission and once before the camera-ready. If a number moved, change the sentence.

## Sources

PDF of each cited source, with the page that supports you. Old web pages as archived copies. Vendor numbers: document and revision.

## Drafts

Keep Version 1 and the opponent's page. In May someone will ask "have you considered", and the answer is in those.

## Experience data

Often confidential. Keep a note with: who holds the data, what was counted and how, who permitted publication, until when. The claim must be defensible without showing it.

## For those who follow

The criterion is that others start. Provide after acceptance: the trace if you may, the microbenchmarks, the envelope as a small script with constants that can be changed, and the list of open problems as a page which you keep. That small repository is worth more than a prototype.

## AI

Log what tools did, as ACM's policy covers the paper. Text and code apart.

## Output

```text
[HotOS record] claims <n>: cited <n>, measured <n>, opinion marked <n>
[Rerun] <date>, moved <n, sentences changed>
[Sources] stored with page <n of n>
[Confidential] held by <x>, permitted by <x>
[For followers] benchmarks, envelope, problem page: <links after acceptance>
```

## Reverify each cycle

- Nothing but the AI provisions.
