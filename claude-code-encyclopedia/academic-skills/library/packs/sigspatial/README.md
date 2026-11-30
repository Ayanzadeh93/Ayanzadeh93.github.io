# SIGSPATIAL skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about SIGSPATIAL

Review is single-blind, so names and affiliations must be on the paper. Experiment, benchmark, and experience papers carry [Experiment] in the title. A full submission may come back as a 4-page short paper, which can be cut to a 3-page poster to avoid the fee. AI use has to be disclosed or the paper may be desk-rejected. Deadlines are in Pacific Time.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

Stored length: 10 pages excluding references, with up to 2 pages of appendix after the references. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [sigspatial-topic-selection](skills/sigspatial-topic-selection/) | Use when deciding whether spatial work belongs at SIGSPATIAL and in which track: research, experiment, vision, applications, industrial, short, or demo. Tests what space contributes. Does not format. |
| [sigspatial-workflow](skills/sigspatial-workflow/) | Use when planning a SIGSPATIAL paper through abstract, decision, camera-ready, and a November conference. Tracks Pacific Time deadlines, extensions, and the short-paper choice. Does not write. |
| [sigspatial-writing-style](skills/sigspatial-writing-style/) | Use when writing SIGSPATIAL prose and maps. Leads with a place and a question, states the spatial property, and places the AI statement. Does not check limits. |
| [sigspatial-related-work](skills/sigspatial-related-work/) | Use when comparing spatial methods across databases, GIScience, mining, and remote sensing for SIGSPATIAL. Makes extents, units, and splits comparable. Authors are visible. Does not run code. |
| [sigspatial-experiments](skills/sigspatial-experiments/) | Use when designing SIGSPATIAL evaluation for queries, models, trajectories, networks, or geospatial AI. Sets spatial splits, skew, scale, and unit effects. Does not keep records. |
| [sigspatial-reproducibility](skills/sigspatial-reproducibility/) | Use when recording spatial data versions, coordinate systems, geometry cleaning, and index builds behind SIGSPATIAL results. Does not package the release. |
| [sigspatial-supplementary](skills/sigspatial-supplementary/) | Use when fitting a SIGSPATIAL paper into 10 pages with a 2-page appendix after the references, or cutting it to 4 or 3. Does not change the claim. |
| [sigspatial-artifact](skills/sigspatial-artifact/) | Use when releasing SIGSPATIAL code, data, or benchmarks. Covers map licences, trajectory privacy, and coordinate-safe packaging. The research call has no artifact evaluation. Does not tune methods. |
| [sigspatial-submission](skills/sigspatial-submission/) | Use when auditing a SIGSPATIAL PDF and EasyChair entry. Checks that names are present, the suffix, 10 pages and appendix after references, the AI statement, and conflicts. Does not edit science. |
| [sigspatial-review-process](skills/sigspatial-review-process/) | Use when SIGSPATIAL decisions arrive: full, short, or reject. Interprets reviews under single-blind and settles the 4-page or 3-page choice. Does not write responses. |
| [sigspatial-author-response](skills/sigspatial-author-response/) | Use when asked to answer SIGSPATIAL reviews. The research call has no rebuttal, so this prepares a change log, a chair message, or a journal cover letter. Does not contact reviewers. |
| [sigspatial-camera-ready](skills/sigspatial-camera-ready/) | Use after SIGSPATIAL acceptance. Follows the published steps on template, page limits by type, letter size, fonts, rights, and separate registrations. Does not add experiments beyond reviews. |
| [sigspatial-oral](skills/sigspatial-oral/) | Use when preparing a SIGSPATIAL full talk or the mandatory lightning talk and silent video for a short paper. Walks through one place on one map. Does not make the board. |
| [sigspatial-poster](skills/sigspatial-poster/) | Use when making a SIGSPATIAL poster for a short, demo, or TSAS paper. Applies the published size and ID rules and builds the board around a map. Does not produce the video. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigspatial/skills/* ~/.claude/skills/
cp -R packs/sigspatial/skills/* ~/.agents/skills/
cp -R packs/sigspatial/skills/* ~/.gemini/config/skills/
```
