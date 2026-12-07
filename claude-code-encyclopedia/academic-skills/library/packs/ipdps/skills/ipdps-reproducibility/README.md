# ipdps-reproducibility

Use when keeping the records behind IPDPS results so the post-acceptance Artifact Description appendix can be written, including proprietary or unshareable cases. Does not write the appendix.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-reproducibility/` | `~/.claude/skills/ipdps-reproducibility/` |
| Codex | `.agents/skills/ipdps-reproducibility/` | `~/.agents/skills/ipdps-reproducibility/` |
| Antigravity | `.agents/skills/ipdps-reproducibility/` | `~/.gemini/config/skills/ipdps-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
