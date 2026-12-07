---
name: esa-artifact
description: Use when releasing code, instances or certificates with an ESA paper, especially Track E: repository layout, build instructions, archiving and linking in LIPIcs. Gives packaging steps. Does not claim ESA evaluates artifacts.
---

# ESA artifact

## Status of artifact evaluation

The ESA 2026 call and the ALGO 2026 pages read on 7 December 2026 describe no artifact evaluation and no badges. Do not claim any. Release code because Track E claims are hard to trust without it and because others will want to compare against you, as you wanted to compare against them.

Sources: https://algo-conference.org/2026/esa/ · https://algo-conference.org/2026/

## Minimum useful release

| Item | Content |
|---|---|
| README | Claim, requirements, three commands: build, test, reproduce |
| LICENSE | One you and your institution agree on |
| src/ | Your method, separated from third-party code |
| third_party/ | Pinned versions or fetch scripts, with their licences |
| instances/ | Download script and checksums, not copies you may not redistribute |
| scripts/ | One per figure or table |

## Single-blind convenience

Because ESA submissions carry author names, you can link a public repository at submission time. Tag the exact submitted state (for example `esa-submission`) and do not rewrite that tag. Reviewers who look weeks later should see what you measured.

## Clean-machine test

```bash
set -e
URL=${1:?usage: check.sh <repository-url>}
d=$(mktemp -d); git clone -q "$URL" "$d/a"; cd "$d/a"
[ -f README.md ] || { echo "no README"; exit 1; }
[ -f LICENSE ] || echo "WARNING: no licence file"
make && make test && echo "builds and tests from a clean clone"
```

Run it in a container or on a colleague's machine; your own machine has libraries you forgot.

## Quick mode

Provide a run that finishes in about ten minutes on a laptop with a subset of instances, and state which paper claims it cannot show.

## Certificates

For exact algorithms and lower bounds proved by search, ship solutions or proofs with an independent checker. A claimed optimum with its certificate is verifiable by anyone in seconds even when finding it took days.

## Archiving and citation

Repositories disappear. Deposit the tagged release in an archive that gives a persistent identifier, and put that identifier in the camera-ready. The LIPIcs class has a field for supplementary material; ask the proceedings chairs after notification whether they expect anything specific there.

## When you cannot release

Proprietary data or code from a partner: say so in the paper, give a public surrogate instance family that shows the same behaviour, and do not let a headline claim rest only on the closed part.

## Output

```text
[Release] public / partial / none (<reason>)
[Tag] <name, commit>
[Clean build] pass / fail
[Quick mode] <minutes, claims covered>
[Archive identifier] <planned or done>
```

## Reverify each cycle

- Whether ESA or ALGO announces artifact evaluation.
