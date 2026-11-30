---
name: acsac-reproducibility
description: Use when keeping ACSAC experiments repeatable and compatible with the year's artifact metadata. Suits originals and reproductions. Does not write the README.
---

# ACSAC reproducibility

Use this while working. Artifact evaluation asks for a mapping from components to claims and for runtimes: collect them as you go.

Call: https://www.acsac.org/2026/submissions/papers/ · Artifacts: https://www.acsac.org/2026/submissions/papers/artifacts/

## Claim register

```text
id | sentence in paper | experiment | command | inputs (hash) | machine class | wall time | memory | disk | tolerance | scaled-down version | status
C3 | "7 alarms per analyst-day at site A" | shadow deployment | - | logs, private | - | 21 days | | | - | replay of 1 day, synthetic | run 2026-03
```

Fields on time, memory, disk, network, and special hardware are asked at artifact registration. The scaled-down column exists as proposed experiments should take at most a day, and you must justify how the small one still supports the claim.

## Machines that are not yours

An artifact has to work on other machines: no hard-coded paths, addresses, usernames, identifiers. Enforce it early by running everything in a container as another user with a random home.

```bash
grep -RInE '/home/[a-z]|/Users/|/root/|[0-9]{1,3}(\.[0-9]{1,3}){3}|localhost:[0-9]{4,5}|C:\\\\' --include='*.py' --include='*.sh' --include='*.y*ml' --include='*.toml' . | grep -vE '127\.0\.0\.1|0\.0\.0\.0' | head -30
docker run --rm --user 12345:12345 -e HOME=/tmp/h -v "$PWD":/w:ro -w /w your-image ./check.sh   # edit image and script
```

## Environment

Kernel, mitigations, distribution, package lock, compiler flags, container digest. For language models: identifier as returned, date, settings, all prompts and replies. Closed models disappear: say in the paper what cannot be repeated.

## Real-world data

Permission, retention, who may see it, deletion. A synthetic substitute with documented differences, made while the real data are still there for comparison.

## For reproductions

Keep **their** artifact untouched in one directory with its commit, and **your** patches in another as files, each with a reason. A log of every deviation: what failed, what you tried, what you asked the authors, the answer, the decision. It becomes a table in the paper. Time spent, per claim, is data as well.

## Freezing

Tag at submission, at response, at revision. The minor revision month is short, and rebuilding in it is what makes people miss it.

## Output

```text
[ACSAC record] claims <n>, with time/memory/disk <n>, scaled-down justified <n>
[Other machine] runs as random user: yes/no, hard-coded <none>
[Models] identifiers, dates, replies stored
[Private data] substitute compared while real available
[R+R] original untouched, patches <n>, deviations logged <n>
[Tags] submission, response, revision
```

## Reverify each cycle

- What artifact registration asks for.
