---
name: cade-artifact
description: Use when preparing the software or data link a CADE paper must give when they matter to its results: buildable, versioned, with a short check. Does not claim badges.
---

# CADE artifact

The call requires: if software or data is relevant to a paper, a link giving access must be provided to enable reproduction of results. This applies at submission.

## Where to put it

An archived snapshot with a DOI is best. A repository link with a tag is acceptable evidence of the version if you do not rewrite history. The call states no anonymity rule, so check with the chairs only if you want to anonymise.

## Contents

```
README            what is reproduced, how long, how much memory
build.sh or Dockerfile
bin/ or source    with licence
problems/         list files, or script fetching the library release
run_sample.sh     10 problems, minutes
run_all.sh        the tables
logs/             your original logs
check.py          compares fresh results with logs
```

## Test on a clean machine

Build from an empty container with no network after fetching, if you can. Time the sample.

## Licences

State the licence of your code and of anything bundled. Benchmark libraries have their own terms; fetch rather than copy when unsure.

## No badge claims

The call read on 7 December 2026 describes no artifact evaluation committee or badges. Do not print one.

## README skeleton

```
Paper: <title>, tables 1 and 2
Quick check (10 problems, ~5 min): ./run_sample.sh && python3 check.py
Full run: ./run_all.sh   (<core-hours>)
Library release needed: <name and version>
Known differences on other hardware: problems near the limit may flip
```

## Failure messages

If the library is missing, say which release and where to put it, and stop. Do not let the script report zero solved as if it were a result.

## Output

```text
[Link] <url or DOI>, version <tag>
[Sample] runs in <min>, matches logs: yes/no
[Licence] <x>
```

## Mechanised proofs

For a formalisation, give the assistant version, the library commit, the command that checks everything, its duration, and a command that lists axioms used. A reviewer should see the theorem statement in the paper next to its formal counterpart.

## Reverify each cycle

- Link requirement and any evaluation process.
