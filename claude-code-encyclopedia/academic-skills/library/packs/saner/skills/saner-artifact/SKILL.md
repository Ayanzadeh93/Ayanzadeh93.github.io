---
name: saner-artifact
description: Use when preparing a SANER tool or research artifact for release or for the Tool Demo track, given that no 2027 artifact badge track appeared on the pages read. Does not award badges.
---

# SANER artifact

## No badge track found

The SANER 2027 menu read on 2026-12-07 lists research, ERA, short papers and posters, tool demo, industrial, RENE, registered reports, agentic AI4SE, journal first, doctoral symposium and workshops. It shows no artifact evaluation track, and the research call describes no badges. Do not put a badge claim or an expected badge in your paper. If an artifact process is announced later, its rules replace the advice here.

## Where tools are recognised

The Tool Demo track is the nearest thing. Its call asks for a URL where the latest version of the tool can be downloaded or accessed, offers an optional 3 to 5 minute screencast linked in the abstract, and gives accepted demos a programme presentation and a hands-on session. Review there is single-anonymous. Research paper authors are encouraged to submit the corresponding tool. Commercial products and tools being commercialised cannot be accepted.

## Releasing anyway

An analysis tool that others can run gets reused and cited. Minimum release:

| Piece | Detail |
|---|---|
| Archive with DOI | The exact version used in the paper |
| Licence | One that permits research reuse |
| Read-me | Supported languages and versions, unsupported constructs |
| One command | Runs the tool on a bundled small system |
| Expected output | A file to compare against |
| Claim map | Which script gives which table |

## Reverse engineering tools and other people's code

Check the licence of every subject system and dataset before redistributing it. For binaries or decompiled output, redistribution may not be permitted at all; give identifiers and a download script instead. Legal doubts go to your institution.

## Smoke test

```bash
IMG=mytool:paper
command -v docker >/dev/null || { echo "STOP: docker not available"; exit 1; }
docker image inspect "$IMG" >/dev/null 2>&1 || { echo "STOP: build $IMG first"; exit 1; }
docker run --rm --network none "$IMG" ./demo.sh > got.txt && diff -u expected.txt got.txt && echo "demo matches"
```

Names are placeholders. Running without a network exposes hidden downloads.

## Front ends age

Parsers tied to a compiler release break quickly. Ship a container or pin the toolchain and say which versions you tested.

## RENE and reuse

The RENE track asks reproduction papers to identify the instruments they build on and link the artifacts, except for unreleasable proprietary data. If yours is a tool others will reproduce, write the read-me for that reader.

## Output

```text
[Badge track] none found / announced: <>
[Release] DOI <>, licence <>
[One-command demo] passes offline: yes / no
[Tool Demo submission] done / next edition
```

## Reverify each cycle

- Whether artifact evaluation exists, tool track requirements.
