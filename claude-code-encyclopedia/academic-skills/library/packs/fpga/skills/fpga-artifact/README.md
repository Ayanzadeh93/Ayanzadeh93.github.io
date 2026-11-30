# fpga-artifact

Use when deciding on or preparing FPGA artifact evaluation. Separates the 2027 call from a stale FPGA 2024 page and covers hardware, tool licences, and blinding. Does not audit the paper.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-artifact/` | `~/.claude/skills/fpga-artifact/` |
| Codex | `.agents/skills/fpga-artifact/` | `~/.agents/skills/fpga-artifact/` |
| Antigravity | `.agents/skills/fpga-artifact/` | `~/.gemini/config/skills/fpga-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
