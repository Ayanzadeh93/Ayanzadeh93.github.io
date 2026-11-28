# CSCW skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for CSCW (Human-computer interaction). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about CSCW

Name the social setting. If there is no collective activity, CHI or UIST may fit better. Separate what was observed from what the authors recommend.

## Skills

| Skill | What it does |
|---|---|
| [cscw-topic-selection](skills/cscw-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [cscw-workflow](skills/cscw-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [cscw-writing-style](skills/cscw-writing-style/) | Write for how this venue's reviewers actually read. |
| [cscw-related-work](skills/cscw-related-work/) | Place the paper against this venue and its sibling venues. |
| [cscw-experiments](skills/cscw-experiments/) | Choose the evidence this venue expects for the claim. |
| [cscw-reproducibility](skills/cscw-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [cscw-supplementary](skills/cscw-supplementary/) | Split the main paper from the file reviewers may skip. |
| [cscw-artifact](skills/cscw-artifact/) | Prepare the anonymous review artifact and the public release. |
| [cscw-submission](skills/cscw-submission/) | Audit the files against the live call before upload. |
| [cscw-review-process](skills/cscw-review-process/) | Read the reviews in the order that can change the decision. |
| [cscw-author-response](skills/cscw-author-response/) | Answer the reviews inside this venue's response format. |
| [cscw-camera-ready](skills/cscw-camera-ready/) | Turn the accepted paper into the version of record. |
| [cscw-oral](skills/cscw-oral/) | Cut the paper into this venue's talk slot. |
| [cscw-poster](skills/cscw-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/cscw/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/cscw/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/cscw/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `cscw-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `cscw-workflow`
- Write for how this venue's reviewers actually read. → `cscw-writing-style`
- Place the paper against this venue and its sibling venues. → `cscw-related-work`

## Pack structure

```
packs/cscw/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── cscw-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://cscw.acm.org/ before a submission.
- Length stored here: No page limit is stored. Open the cycle the user is targeting.
- Response stored here: CSCW has used more than one deadline a year. Use the response rules for the cycle, not a single annual rebuttal week.
- Poster stored here: Confirm whether this cycle has a poster track.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
