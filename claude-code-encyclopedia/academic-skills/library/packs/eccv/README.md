# ECCV skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ECCV (Computer vision). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ECCV

A paper that is 8 CVPR pages is not 8 ECCV pages. Wide CVPR figures often break in the single column.

## Skills

| Skill | What it does |
|---|---|
| [eccv-topic-selection](skills/eccv-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [eccv-workflow](skills/eccv-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [eccv-writing-style](skills/eccv-writing-style/) | Write for how this venue's reviewers actually read. |
| [eccv-related-work](skills/eccv-related-work/) | Place the paper against this venue and its sibling venues. |
| [eccv-experiments](skills/eccv-experiments/) | Choose the evidence this venue expects for the claim. |
| [eccv-reproducibility](skills/eccv-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [eccv-supplementary](skills/eccv-supplementary/) | Split the main paper from the file reviewers may skip. |
| [eccv-artifact](skills/eccv-artifact/) | Prepare the anonymous review artifact and the public release. |
| [eccv-submission](skills/eccv-submission/) | Audit the files against the live call before upload. |
| [eccv-review-process](skills/eccv-review-process/) | Read the reviews in the order that can change the decision. |
| [eccv-author-response](skills/eccv-author-response/) | Answer the reviews inside this venue's response format. |
| [eccv-camera-ready](skills/eccv-camera-ready/) | Turn the accepted paper into the version of record. |
| [eccv-oral](skills/eccv-oral/) | Cut the paper into this venue's talk slot. |
| [eccv-poster](skills/eccv-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/eccv/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/eccv/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/eccv/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `eccv-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `eccv-workflow`
- Write for how this venue's reviewers actually read. → `eccv-writing-style`
- Place the paper against this venue and its sibling venues. → `eccv-related-work`

## Pack structure

```
packs/eccv/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── eccv-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://eccv.ecva.net/Conferences/2026/SubmissionPolicies before a submission.
- Length stored here: ECCV 2026 snapshot: 14 pages of main text at review and camera-ready. References sit outside the limit.
- Response stored here: The 2026 snapshot does not record a one-page rebuttal. Read the current policy before drafting.
- Poster stored here: No stable ECCV poster size is stored here. Open the current presenter instructions.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
