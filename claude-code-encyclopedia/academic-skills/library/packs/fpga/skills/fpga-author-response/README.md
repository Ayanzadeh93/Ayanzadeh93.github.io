# fpga-author-response

Use when drafting the optional FPGA rebuttal. Answers reviewers' questions with report-backed numbers inside the window. Does not introduce a new design.

Venue: **FPGA** (Reconfigurable computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fpga-author-response/` | `~/.claude/skills/fpga-author-response/` |
| Codex | `.agents/skills/fpga-author-response/` | `~/.agents/skills/fpga-author-response/` |
| Antigravity | `.agents/skills/fpga-author-response/` | `~/.gemini/config/skills/fpga-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fpga/skills/fpga-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fpga/skills/fpga-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fpga/skills/fpga-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.isfpga.org/call-for-papers/ and to follow that page when they disagree.
