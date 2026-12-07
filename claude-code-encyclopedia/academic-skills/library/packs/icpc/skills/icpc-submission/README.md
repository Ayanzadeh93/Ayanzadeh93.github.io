# icpc-submission

Use when auditing an ICPC 2027 PDF and HotCRP entry by track: page limits, IEEEtran options, appendices, anonymity or the lack of it, AI disclosure and reference checks. Does not edit the paper.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-submission/` | `~/.claude/skills/icpc-submission/` |
| Codex | `.agents/skills/icpc-submission/` | `~/.agents/skills/icpc-submission/` |
| Antigravity | `.agents/skills/icpc-submission/` | `~/.gemini/config/skills/icpc-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
