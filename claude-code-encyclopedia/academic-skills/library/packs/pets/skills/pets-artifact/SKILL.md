---
name: pets-artifact
description: Use when preparing a PoPETs artifact for Available, Functional, and Reproduced with ARTIFACT-APPENDIX.md, an iterative review, and material that could harm people. Does not set policy.
---

# PETS artifact

Use this after acceptance. Artifacts are requested from all accepted papers and optional, with strong encouragement.

Guide: https://petsymposium.org/artifacts.php

## Badges

| Badge | Needs |
|---|---|
| Available | Public without approval, permanent place, licence, relevance: everything used. One link leads to all parts |
| Functional | Available (with rare exceptions), documented, complete over all pipeline stages, exercisable in a build environment with pinned versions |
| Reproduced | Functional, and main claims obtained by reviewers: within 5% as a rule of thumb, or qualitatively |

All submissions should apply at least for Available, unless release would endanger someone. Then Functional and Reproduced only. Hosts: GitHub, GitLab, Zenodo, Figshare, institutional. **Not** personal pages, Drive, Dropbox. Commercial plans do not prevent it: a restrictive licence is allowed.

## ARTIFACT-APPENDIX.md

In the README or as a file, sections by badge, all relevant ones filled in. The form asks for a direct link to it and a copy of the paper. Link to a commit or record is collected at the end, after review.

## Practice which reviewers ask for

- A Dockerfile with pinned base (by hash), preferred over an image alone. VM if several nodes must talk, with parameters and build scripts.
- One script to install, run, and show results close to the paper's figures.
- Map: claim, experiment, command, minutes, disk, expected, tolerance.
- Say which results cannot be reproduced here and why.
- Long experiments: a short version **and** the full instructions and results.
- Proprietary model or data: a dummy that exercises the stage, and the expected outcome of the real one.
- Cloud or API: credentials with enough credit in the dedicated form field. Reviewers do not pay.
- Special hardware: say so at submission. A video call or simulation may be arranged.
- Crawls: code, a crawl of a few pages, anonymized raw data or a synthetic stand-in, analysis scripts.

```bash
test -s ARTIFACT-APPENDIX.md || grep -qi 'artifact appendix' README.md 2>/dev/null || echo "MISSING ARTIFACT-APPENDIX.md (or its content in README.md)"
ls LICENSE* >/dev/null 2>&1 || echo "MISSING LICENSE"
F=$(find . -name 'Dockerfile*' -not -path './.git/*' | head -1); [ -n "$F" ] || echo "LOOK: no Dockerfile"
[ -n "$F" ] && grep -nE '^FROM ' "$F" | grep -v '@sha256:' && echo "LOOK: pin the base image by hash"
for r in $(find . -name 'requirements*.txt' -not -path './.git/*'); do grep -nvE '==|^ *#|^ *$|^-' "$r" && echo "LOOK: unpinned in $r"; done
grep -RInE 'drive\.google|dropbox\.com' . --include='*.md' | head -3
find . -size +100M -not -path './.git/*' | head -3
```

## Human-subject papers

Release questionnaires and guides in a reusable text format, recruitment and consent material, codebook, scripts, and demographics. Transcripts only if participants were informed and consented to the release, and say that they did.

Before releasing any row about a person: try to find somebody in it with two facts you know. If it works, aggregate.

## Dangerous artifacts

Exploits and de-anonymization code: who is protected by waiting? Options are delayed release, crippled parameters, a synthetic target, or the exception to Available. Write the choice in the ethics section, too.

## Conversation

Interactive. Reply within one week. Incorporate changes, at least in part, within two. Visible progress in commits. Say when you need longer. An artifact award recognizes quality, completeness, documentation, ease of reuse, and responsiveness.

## Output

```text
[PETS artifact] badges sought <x> / Available waived because <harm>
[Appendix file] sections complete, direct link
[Dockerfile] pinned by hash · [One script] <minutes>
[Claims map] <n>, tolerance, not reproducible <list>
[People] re-identification tried <result>, consent covers release
[Fresh machine run] <who, date>
[Desk] <person>, 1 week / 2 weeks
```

## Reverify each cycle

- Badge text and form fields.
