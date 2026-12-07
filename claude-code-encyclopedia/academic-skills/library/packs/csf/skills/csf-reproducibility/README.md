# csf-reproducibility

Use when making CSF proofs, models and tool results checkable by others: pinned prover versions, clean builds, run scripts and honest scope notes. Does not host anything.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-reproducibility/` | `~/.claude/skills/csf-reproducibility/` |
| Codex | `.agents/skills/csf-reproducibility/` | `~/.agents/skills/csf-reproducibility/` |
| Antigravity | `.agents/skills/csf-reproducibility/` | `~/.gemini/config/skills/csf-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
