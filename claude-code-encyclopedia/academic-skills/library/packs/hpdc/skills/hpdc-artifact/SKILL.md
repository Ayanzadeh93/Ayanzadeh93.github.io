---
name: hpdc-artifact
description: Use when preparing the optional HPDC artifact description or the release after acceptance. Keeps it anonymous in review and runnable on a small machine. Does not change the paper's claims.
---

# HPDC artifact

Use this for what others will run.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## What the call asks

An optional appendix of up to two pages. It should say how to obtain the artifact, what software and hardware it needs, and a simple way to reproduce key results, such as a script or Makefile. Sharing is encouraged and not required. Links have to preserve anonymity. The page does not describe badges or an evaluation committee, so do not promise either. Ask the chairs if you need to know.

For tools and data papers release is expected whenever possible.

## Two pages that work

1. **Summary.** What is in the archive, size, licence, and the one command.
2. **Claim map.** Claim, script, machine needed, minutes, expected shape of the result. Shape, not value: "B beats A above 16 nodes" survives a different network.
3. **Environment.** Versions and the image digest.
4. **Small path.** Something that runs on four ordinary nodes, or in four containers on one. Most readers have no supercomputer.
5. **Not reproducible here.** Scale runs, with the stored logs that support them.

## A small path that proves something

A toy that only prints "ok" is a smoke test. Choose an input where the mechanism is visible at low scale: throttle a link with `tc`, cap memory with cgroups, or shrink buffers so the effect appears at four nodes. State in the appendix that this is what the small path does, and that absolute numbers will differ.

## Anonymous copy

```bash
git archive --format=tar HEAD | tar -x -C ../anon
cd ../anon
grep -RInE 'your-name|your-lab|your-site|/home/|/users/|/projects/|@[a-z.]+\.(edu|gov)' . || true
find . -name '*.ipynb' -o -name '*.pdf' -o -name '*.png' | head   # notebooks and images carry paths and metadata
```

Replace the first patterns with your own. Look also in job scripts (account names, partitions, allocation IDs), module paths that name a machine, log headers, and container labels. If the tool is widely known, the call suggests not sharing its repository in review.

## After acceptance

Archive a tagged version with a DOI. Put raw logs of large runs beside the code, since those are the part nobody can regenerate. Keep the small path in continuous integration so it still works when the first reader arrives.

## Common failures

| Reader sees | Because | Do |
|---|---|---|
| `sbatch: invalid account` | Scripts hold your allocation | A variable, documented |
| Build fails on MPI version | Version assumed | Ship the image or a lock file |
| Numbers unlike the figure | Absolute values promised | Promise shape |
| Dataset 404 | Your scratch URL | Deposit it |

## Output

```text
[HPDC artifact] appendix <pages of 2> / none · anonymous: yes/no
[Claim map] <claim -> script -> machine -> minutes -> shape>
[Small path] <nodes>, shows mechanism: yes/no
[Scale evidence] logs archived at <place>
[Cannot share] <item, reason>
```

## Reverify each cycle

- Whether evaluation or badges were added.
- The page allowance.
