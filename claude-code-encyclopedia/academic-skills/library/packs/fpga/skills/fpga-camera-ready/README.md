# fpga-camera-ready

Use after FPGA acceptance to unblind, complete promised edits, and publish with ACM. Covers long, short, and poster outcomes and the TRETS invitation. Does not redo experiments.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-camera-ready/` | `~/.claude/skills/fpga-camera-ready/` |
| Codex | `.agents/skills/fpga-camera-ready/` | `~/.agents/skills/fpga-camera-ready/` |
| Antigravity | `.agents/skills/fpga-camera-ready/` | `~/.gemini/config/skills/fpga-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
