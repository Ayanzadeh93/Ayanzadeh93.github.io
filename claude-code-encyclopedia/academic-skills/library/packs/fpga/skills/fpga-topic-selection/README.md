# fpga-topic-selection

Use when deciding whether a hardware paper fits FPGA, as long, short, or industry track. Tests what the fabric contributes. Does not check the PDF or write a rebuttal.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-topic-selection/` | `~/.claude/skills/fpga-topic-selection/` |
| Codex | `.agents/skills/fpga-topic-selection/` | `~/.agents/skills/fpga-topic-selection/` |
| Antigravity | `.agents/skills/fpga-topic-selection/` | `~/.gemini/config/skills/fpga-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
