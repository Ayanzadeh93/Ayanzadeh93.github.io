# ipdps-supplementary

Use when an IPDPS draft overflows ten pages and you are tempted to attach proofs, tables or code: what is not allowed at submission and what may follow acceptance. Does not grant exceptions.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-supplementary/` | `~/.claude/skills/ipdps-supplementary/` |
| Codex | `.agents/skills/ipdps-supplementary/` | `~/.agents/skills/ipdps-supplementary/` |
| Antigravity | `.agents/skills/ipdps-supplementary/` | `~/.gemini/config/skills/ipdps-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
