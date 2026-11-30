# fpga-submission

Use when auditing an FPGA PDF and HotCRP entry. Checks category limits, sigconf, blinding of people, grants, and repositories, five-year conflicts, and the artifact answer. Does not rewrite text.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-submission/` | `~/.claude/skills/fpga-submission/` |
| Codex | `.agents/skills/fpga-submission/` | `~/.agents/skills/fpga-submission/` |
| Antigravity | `.agents/skills/fpga-submission/` | `~/.gemini/config/skills/fpga-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
