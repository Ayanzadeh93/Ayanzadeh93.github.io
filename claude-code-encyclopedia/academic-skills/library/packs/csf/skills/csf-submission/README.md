# csf-submission

Use when auditing a CSF 2027 PDF before upload: 12 pages or a 16 page revision, IEEEtran with line numbers, anonymity, ethics, AI acknowledgment, reserve reviewer and resubmission papers. Does not edit.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-submission/` | `~/.claude/skills/csf-submission/` |
| Codex | `.agents/skills/csf-submission/` | `~/.agents/skills/csf-submission/` |
| Antigravity | `.agents/skills/csf-submission/` | `~/.gemini/config/skills/csf-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
