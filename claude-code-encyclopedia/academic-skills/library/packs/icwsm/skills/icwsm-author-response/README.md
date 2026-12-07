# icwsm-author-response

Use when writing the ICWSM response statement that accompanies a revise-and-resubmit, or the change summary for a previously rejected paper. Maps points to edits. Does not invent analyses.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-author-response/` | `~/.claude/skills/icwsm-author-response/` |
| Codex | `.agents/skills/icwsm-author-response/` | `~/.agents/skills/icwsm-author-response/` |
| Antigravity | `.agents/skills/icwsm-author-response/` | `~/.gemini/config/skills/icwsm-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
