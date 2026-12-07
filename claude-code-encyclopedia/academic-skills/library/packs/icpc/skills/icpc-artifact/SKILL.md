---
name: icpc-artifact
description: Use when preparing the code, data or tool behind an ICPC paper, including the public availability duty for tool demos and artifact links for replications. Does not claim badges.
---

# ICPC artifact

## Is there artifact evaluation?

The ICPC 2027 track menu lists Research, ERA, Journal First, RENE, Tool Demonstration and an early career award. The pages read on 2026-12-07 do not describe an artifact evaluation track or badges, so do not promise a badge in the paper or the response to anyone. Sharing duties come from the individual calls.

## Duties by track

| Track | What the call asks |
|---|---|
| Research | Data to the committee or a stated reason; intent about public release |
| ERA | Replication packages not required; sharing data and scripts encouraged |
| RENE | Availability of artifacts is a review standard; replications link all artifacts used and report |
| Tool Demonstration | Source code or binaries publicly available, for example GitHub, Zenodo, Figshare or the tool site |

Tool track: https://conf.researchr.org/track/icpc-2027/icpc-2027-tool-demonstration

## The tool demo video

Optional but encouraged: a 3 to 5 minute screencast with annotations or voice-over, its URL in the abstract, posted on YouTube or the tool site. Script it as one comprehension task from start to finish.

| Time | Shot |
|---|---|
| 0:00 | The question a developer has about a real codebase |
| 0:30 | Doing it without the tool, briefly |
| 1:00 | Loading the project |
| 1:30 | The answer found with the tool |
| 3:30 | One limitation, shown not hidden |
| 4:00 | Where to get it |

## Readme a stranger can follow

1. One sentence on what it helps someone understand.
2. Requirements with versions.
3. Install in as few commands as possible.
4. A bundled example project and the expected screen or output.
5. Mapping from paper claims to scripts.
6. Licence.
7. Known failures.

## Archive a version

A repository head changes. Tag the version described, and deposit a copy in an archive that issues a persistent identifier. Cite that version in the camera-ready.

## Trial by a stranger

Hand the link to someone outside the project with no help. Note the first point where they stop. For comprehension tools this is often an indexing step that silently fails on a second language or build system. Fix it or document it before the demo.

## Output

```text
[Track duty] <what the call asks>
[Public] source / binary / data: <link or reason>
[Tag] <version>, archive id <id or none>
[Outside run] passed / stopped at <step>
[Video] <length> or not planned
```

## Reverify each cycle

- Whether an artifact track or badges appear, and the tool availability rule.
