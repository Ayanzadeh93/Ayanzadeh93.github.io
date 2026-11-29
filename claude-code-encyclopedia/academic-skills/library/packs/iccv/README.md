# ICCV skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ICCV (Computer vision). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ICCV

ICCV is held in odd years. In an even year, do not invent an ICCV deadline. ECCV is the usual alternative, and it is not this template.

## Skills

| Skill | What it does |
|---|---|
| [iccv-topic-selection](skills/iccv-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [iccv-workflow](skills/iccv-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [iccv-writing-style](skills/iccv-writing-style/) | Write for how this venue's reviewers actually read. |
| [iccv-related-work](skills/iccv-related-work/) | Place the paper against this venue and its sibling venues. |
| [iccv-experiments](skills/iccv-experiments/) | Choose the evidence this venue expects for the claim. |
| [iccv-reproducibility](skills/iccv-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [iccv-supplementary](skills/iccv-supplementary/) | Split the main paper from the file reviewers may skip. |
| [iccv-artifact](skills/iccv-artifact/) | Prepare the anonymous review artifact and the public release. |
| [iccv-submission](skills/iccv-submission/) | Audit the files against the live call before upload. |
| [iccv-review-process](skills/iccv-review-process/) | Read the reviews in the order that can change the decision. |
| [iccv-author-response](skills/iccv-author-response/) | Answer the reviews inside this venue's response format. |
| [iccv-camera-ready](skills/iccv-camera-ready/) | Turn the accepted paper into the version of record. |
| [iccv-oral](skills/iccv-oral/) | Cut the paper into this venue's talk slot. |
| [iccv-poster](skills/iccv-poster/) | Lay out this venue's poster after the live board size is confirmed. |

## Install the whole pack

Install one skill, or copy every folder under `skills/`. Paths differ by agent. Restart the session after copying.

| Agent | Project folder | Personal folder |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |

From the repository root:

```bash
# Claude Code
mkdir -p ~/.claude/skills
cp -R packs/iccv/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/iccv/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/iccv/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `iccv-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `iccv-workflow`
- Write for how this venue's reviewers actually read. → `iccv-writing-style`
- Place the paper against this venue and its sibling venues. → `iccv-related-work`

## Pack structure

```
packs/iccv/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── iccv-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://iccv.thecvf.com/Conferences/2025/AuthorGuidelines before a submission.
- Length stored here: ICCV 2025 snapshot: 8 pages of main text at review and at camera-ready. References sit outside the limit.
- Response stored here: One-page PDF in the ICCV 2025 snapshot, no external links.
- Poster stored here: Confirm the ICCV board size on the current call. Do not assume the CVPR 84 by 42 inch board.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
