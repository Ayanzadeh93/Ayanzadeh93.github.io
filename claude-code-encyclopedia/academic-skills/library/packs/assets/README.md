# ASSETS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ASSETS (Accessibility). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ASSETS

Name who the work is for in specific terms. State how disabled people were involved. If they were only imagined users, say that. Do not frame the work as curing a person. An inaccessible PDF is a desk reject under the ASSETS 2026 technical-paper page.

## Skills

| Skill | What it does |
|---|---|
| [assets-topic-selection](skills/assets-topic-selection/) | ASSETS versus CHI, W4A, or TACCESS. |
| [assets-workflow](skills/assets-workflow/) | Order the campaign, including the ethics check and the accessible PDF. |
| [assets-writing-style](skills/assets-writing-style/) | Barrier on the first page. No cure language. |
| [assets-related-work](skills/assets-related-work/) | ASSETS, TACCESS, CHI, W4A. Third person, real bibliography. |
| [assets-experiments](skills/assets-experiments/) | Who took part, which assistive technology, what failed. |
| [assets-reproducibility](skills/assets-reproducibility/) | Protocol, version, and what will not be released. |
| [assets-supplementary](skills/assets-supplementary/) | Anonymous, accessible supplement and video. |
| [assets-artifact](skills/assets-artifact/) | Review copy anonymous. No uncleared participant data. |
| [assets-submission](skills/assets-submission/) | Manuscript template, anonymity, accessible PDF. |
| [assets-review-process](skills/assets-review-process/) | Sort reviews before the short rebuttal window. |
| [assets-author-response](skills/assets-author-response/) | Rebuttal from evidence already in hand. |
| [assets-camera-ready](skills/assets-camera-ready/) | Names, ORCID, and a PDF that is still accessible after TAPS. |
| [assets-oral](skills/assets-oral/) | Talk that can be followed without seeing the slides. |
| [assets-poster](skills/assets-poster/) | Confirmed board size and a spoken 60-second tour. |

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
cp -R packs/assets/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/assets/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/assets/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `assets-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `assets-workflow`
- Write for how this venue's reviewers actually read. → `assets-writing-style`
- Place the paper against this venue and its sibling venues. → `assets-related-work`

## Pack structure

```
packs/assets/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── assets-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://www.sigaccess.org/ before a submission.
- Length stored here: No page limit is stored. No ASSETS writing pack was found in the catalogs checked. Open the current call.
- Response stored here: Read the current ASSETS response rule. Do not assume a CVPR one-page PDF.
- Poster stored here: Confirm the ASSETS poster instructions for that year.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/makeabilitylab/accessibility-literature-survey
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
