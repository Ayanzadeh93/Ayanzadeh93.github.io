---
name: ismb-reproducibility
description: Use when making an ISMB paper meet the code and data rule: public repository linked in the abstract, documented and complete by 14 January, results reproducible. Does not write code.
---

# ISMB reproducibility

## The rule, which has teeth

All submitted Proceedings papers that use code must link to publicly accessible source code and ensure the results can be reproduced, with data links wherever possible. The link goes in the Availability and Implementation part of the abstract. The repository must be complete enough, with clear documentation, for reviewers to examine by the submission deadline. Lack of code or reproducibility is grounds for rejection.

There is no "available after acceptance" option in that wording.

## Minimum repository

```text
README.md        what it does, install, one command per figure or table
LICENSE          terms of use
environment.yml  or container file with versions
data/README      accessions, download script, checksums
scripts/         fig2.sh, table1.sh
example/         tiny input and expected output
```

## README shape

State: purpose in two lines; tested operating system; install steps from a clean machine; a one-minute example with expected output; how to regenerate each result, with time and memory; where data come from and their licences; how to cite.

## The clean-machine test

Have someone who has not seen the code follow the README on a fresh account or container. Time it. Every question they ask you is a missing sentence.

```bash
URL=https://github.com/<org>/<repo>; D=$(mktemp -d)
command -v git >/dev/null || { echo "STOP: git missing"; exit 1; }
git clone --depth 1 "$URL" "$D/r" >/dev/null 2>&1 || { echo "STOP: cannot clone without credentials; reviewers cannot either"; exit 1; }
cd "$D/r"; for f in README* LICENSE*; do [ -e "$f" ] || echo "MISSING $f"; done
grep -rnIE '/home/[a-z]|/Users/|/scratch/|/data/groups' . | head
find . -size +50M
```

Run it with credentials switched off, or from another machine, so that a private repository cannot pass.

## Data

- Public data: accessions and the exact processing commands.
- Large intermediates: deposit in an archive with a persistent identifier.
- Controlled human data: say how access is requested, and provide a synthetic or public example that exercises the whole pipeline.
- Databases that update: record the release and, where licence allows, keep a snapshot.

## The ISCB software statement

ISCB's software sharing statement holds that software needed to understand, reproduce and build on published results should be made available, that availability statements should be specific about source, cost and redistribution rights, and that no single licence model should be mandated. Choose a licence knowingly and write it in the abstract line or README.

Statement: https://www.iscb.org/about-iscb/policy-statements-bylaws-and-legal-documents/software-sharing-policy

## Freeze

Tag the commit used for the paper and name the tag in the README. Development may continue on the main branch; the tag is what the numbers refer to.

## Output

```text
[Repo] <url> public yes/no · tag <x> · licence <x>
[Clean run] by <name>, <minutes>, result matches yes/no
[Data] <accessions>, controlled parts <how>
[Abstract line] present yes/no
```

## Reverify each cycle

- Exact wording of the code rule and where the link must appear.
