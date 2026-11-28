---
name: rss-reproducibility
description: Use when recording the platform, trial count, and command behind an RSS result. Marks a single demo as a demo. Does not promise a public release the license does not allow.
---

# RSS reproducibility

Use this after `rss-experiments`. The public release is `rss-artifact`.

## What to record

One row for the result in the abstract:

- Robot or simulator, with the version.
- The condition that would count as a failure.
- Trial count. If it is one demo, write "one demo."
- The command, gain, or checkpoint.
- What you will not release.

Planned work stays marked planned.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A mean with no trial count | The table is not interpretable | Add the count or call it a demo |
| Missing platform version | Nobody can rerun it | Write the version |
| Planned trials written as done | Fabricated evidence | Delete them |
| The ledger uploaded inside an anonymous PDF | Identity leak if it names the lab | Keep it out of the review file |

## Output

```text
[RSS recipe] complete / gaps
[Result] <abstract claim>
[Trials] <count or "one demo">
[Version] <or missing>
[Not released] <list>
```

## Reverify each cycle

- Whether the submission system accepts code, and whether that file must be anonymous.
