---
name: eurosys-artifact
description: Use when preparing EuroSys artifact evaluation for Available, Functional, and Reproduced, from packaging to the archive DOI. Follows the three checklists. Does not change results.
---

# EuroSys artifact

Use this at week 6, since ten days separate notification and deadline.

Process: https://sysartifacts.github.io/eurosys2027/ · Checklists: https://sysartifacts.github.io/eurosys2027/badges · Call: https://2027.eurosys.org/cfp.html

## Facts

Optional, after acceptance, single blind: evaluators know the authors. Cooperative: problems may be fixed during evaluation if time allows. At least one author per artifact answers mail during the kick-the-tires period. Evaluators expect about five hours per artifact.

You register which of **three combinations** you target:

| Target | For |
|---|---|
| Available, Functional, Reproduced | Nearly all software, hardware where possible |
| Available, Functional | Data sets, or environments you cannot give access to |
| Functional, Reproduced | Artifacts that cannot be public |

Other combinations cannot be requested. If the first target fails in part, one of the other two may be awarded.

## Available

Public archive with irrevocable versions and long-term storage: Zenodo counts, GitHub does not. A licence that permits comparison and extension, for example MIT or CC-BY. A README that names the paper. Judged when evaluation **ends**, so develop on GitHub and archive last. Promises of later release are not accepted.

## Functional

README: each component and its relation to the paper, the exact environment used, and a warning if anything is destructive or malicious. Then all relevant code and data **and only those**: remove old branches, dead scripts, unused traces. Modified third-party code kept apart from the original. Scripts that verify soundness claims (list proof assumptions) and countable claims (lines per module). What was changed in raw data.

For programs also: a minimal working example to run and to extend, compile steps, configuration, resources per kind of experiment ("5 minutes, 10 GB"), and unusual behaviour to expect. Dependencies precise and installable by a package manager. Operating-system-level ones in a VM or container **with the script that builds it**. Proprietary ones with instructions and a mock. An example input for each kind of experiment. Works in other environments than yours.

## Reproduced

One script per experiment, documented and able to survive a second run or a missing argument. One script that turns results into something close to the paper's table or plot. Active time of the evaluator: a few minutes. Producing the right number is not enough, since the script must show that it computes the claim.

## Rehearse on a stranger's machine

```bash
git rev-parse HEAD >/dev/null || { echo "STOP: run this in the artifact repository"; exit 1; }
W=$(mktemp -d) && git archive --format=tar HEAD | tar -x -C "$W" && cd "$W"
ls; test -f README.md && test -f LICENSE && echo "files ok"
grep -RnE '/home/|/Users/|/mnt/|\.(internal|corp|local)\b' --include='*.sh' --include='*.py' --include='Makefile' --include='*.y*ml' . | head
grep -RnE 'TODO|FIXME|old_|_bak|deprecated' . | head
for s in experiments/*.sh; do [ -f "$s" ] || continue; bash -n "$s" || echo "SYNTAX $s"; grep -q 'set -e' "$s" || echo "no set -e: $s"; done
```

Run every experiment twice in a row. The second run finds the mounted disks, open ports, and leftover files that the first one hid.

## Claims table in the README

| Paper | Claim | Command | Human time | Machine time | Expected | Accept if |
|---|---|---|---|---|---|---|
| Fig. 7 | 1.4x median | `./exp/fig7.sh` | 1 min | 40 min | 1.3 to 1.5 | order kept |

Write "accept if" yourself. It prevents a debate about 1.37 against 1.40.

## Small and full

Provide a reduced setting that runs in minutes on one machine, and the real one. Say what shape the reduced one shows and what it cannot. If hardware is rare, give remote access through something that does not log evaluators.

## Award

Artifacts with all badges are eligible for a Distinguished Artifact award for documentation, simple installation, ease of use, and extensibility.

## Output

```text
[EuroSys artifact] target <combination> · registered <date>
[Available] archive <x>, licence <x>, README names paper
[Functional] only relevant files, dependencies scripted, environment by script, example per kind
[Reproduced] scripts <n of n>, run twice, plots scripted, human minutes <n>
[Stranger run] <who, machine, date, stuck at>
[Claims table] rows <n> with accept-if
[Mail desk] <person> during <dates> · [DOI] <x> by <date>
```

## Reverify each cycle

- Dates marked to be confirmed, checklists, and the packaging guide.
