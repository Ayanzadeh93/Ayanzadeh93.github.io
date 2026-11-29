# UIST skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for UIST (Human-computer interaction). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about UIST

The contribution is something a person can operate. Show the system. If no prototype exists, say so. A benchmark-only ML paper is usually the wrong venue.

## Skills

| Skill | What it does |
|---|---|
| [uist-topic-selection](skills/uist-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [uist-workflow](skills/uist-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [uist-writing-style](skills/uist-writing-style/) | Write for how this venue's reviewers actually read. |
| [uist-related-work](skills/uist-related-work/) | Place the paper against this venue and its sibling venues. |
| [uist-experiments](skills/uist-experiments/) | Choose the evidence this venue expects for the claim. |
| [uist-reproducibility](skills/uist-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [uist-supplementary](skills/uist-supplementary/) | Split the main paper from the file reviewers may skip. |
| [uist-artifact](skills/uist-artifact/) | Prepare the anonymous review artifact and the public release. |
| [uist-submission](skills/uist-submission/) | Audit the files against the live call before upload. |
| [uist-review-process](skills/uist-review-process/) | Read the reviews in the order that can change the decision. |
| [uist-author-response](skills/uist-author-response/) | Answer the reviews inside this venue's response format. |
| [uist-camera-ready](skills/uist-camera-ready/) | Turn the accepted paper into the version of record. |
| [uist-oral](skills/uist-oral/) | Cut the paper into this venue's talk slot. |
| [uist-poster](skills/uist-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/uist/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/uist/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/uist/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `uist-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `uist-workflow`
- Write for how this venue's reviewers actually read. → `uist-writing-style`
- Place the paper against this venue and its sibling venues. → `uist-related-work`

## Pack structure

```
packs/uist/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── uist-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://uist.acm.org/ before a submission.
- Length stored here: No page limit is stored. Open the current UIST call.
- Response stored here: Read the current UIST response rule before drafting. Do not import a CVPR rebuttal.
- Poster stored here: UIST presentations are often a talk plus a demo. Confirm the current demo format before designing a poster.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
