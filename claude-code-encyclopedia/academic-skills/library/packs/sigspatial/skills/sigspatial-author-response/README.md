# sigspatial-author-response

Use when asked to answer SIGSPATIAL reviews. The research call has no rebuttal, so this prepares a change log, a chair message, or a journal cover letter. Does not contact reviewers.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-author-response/` | `~/.claude/skills/sigspatial-author-response/` |
| Codex | `.agents/skills/sigspatial-author-response/` | `~/.agents/skills/sigspatial-author-response/` |
| Antigravity | `.agents/skills/sigspatial-author-response/` | `~/.gemini/config/skills/sigspatial-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
