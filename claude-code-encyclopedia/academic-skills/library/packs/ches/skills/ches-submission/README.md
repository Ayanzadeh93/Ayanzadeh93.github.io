# ches-submission

Use when auditing a TCHES submission: class for the issue, 20 pages with appendices before the bibliography, anonymity in files and traces, title marks, approvals, conflicts, presence. Does not edit.

Venue: **CHES** (Cryptographic hardware and embedded systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ches-submission/` | `~/.claude/skills/ches-submission/` |
| Codex | `.agents/skills/ches-submission/` | `~/.agents/skills/ches-submission/` |
| Antigravity | `.agents/skills/ches-submission/` | `~/.gemini/config/skills/ches-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ches/skills/ches-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ches/skills/ches-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ches/skills/ches-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://ches.iacr.org/2027/callforpapers.php and to follow that page when they disagree.
