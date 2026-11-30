# fpga-reproducibility

Use when recording FPGA builds so a reported number can be traced to a bitstream. Covers tool versions, constraints, seeds, and board state. Does not handle badges.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-reproducibility/` | `~/.claude/skills/fpga-reproducibility/` |
| Codex | `.agents/skills/fpga-reproducibility/` | `~/.agents/skills/fpga-reproducibility/` |
| Antigravity | `.agents/skills/fpga-reproducibility/` | `~/.gemini/config/skills/fpga-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
