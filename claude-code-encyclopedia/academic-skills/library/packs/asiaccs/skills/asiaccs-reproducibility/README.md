# asiaccs-reproducibility

Use when recording AsiaCCS experiments involving exploits, live systems, malware, or users. Keeps evidence safe, dated, and shareable in part. Does not decide what to release.

Venue: **AsiaCCS** (Computer and communications security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/asiaccs-reproducibility/` | `~/.claude/skills/asiaccs-reproducibility/` |
| Codex | `.agents/skills/asiaccs-reproducibility/` | `~/.agents/skills/asiaccs-reproducibility/` |
| Antigravity | `.agents/skills/asiaccs-reproducibility/` | `~/.gemini/config/skills/asiaccs-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/asiaccs/skills/asiaccs-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/asiaccs/skills/asiaccs-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/asiaccs/skills/asiaccs-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://asiaccs2027.cityu.edu.mo/call-for-papers/ and to follow that page when they disagree.
