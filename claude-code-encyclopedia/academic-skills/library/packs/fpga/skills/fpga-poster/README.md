# fpga-poster

Use when an FPGA long or short submission is accepted as a poster. Clarifies what is published and lays out a board around a floorplan. Does not trim the talk.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-poster/` | `~/.claude/skills/fpga-poster/` |
| Codex | `.agents/skills/fpga-poster/` | `~/.agents/skills/fpga-poster/` |
| Antigravity | `.agents/skills/fpga-poster/` | `~/.gemini/config/skills/fpga-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
