# fpga-writing-style

Use when writing or revising FPGA prose. Gets the device, flow stage, and bottleneck on page 1 and makes every number say where it came from. Does not count pages.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-writing-style/` | `~/.claude/skills/fpga-writing-style/` |
| Codex | `.agents/skills/fpga-writing-style/` | `~/.agents/skills/fpga-writing-style/` |
| Antigravity | `.agents/skills/fpga-writing-style/` | `~/.gemini/config/skills/fpga-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
