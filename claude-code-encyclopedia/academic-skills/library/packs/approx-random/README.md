# APPROX/RANDOM skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about APPROX/RANDOM

APPROX and RANDOM are two co-located conferences with one joint call, separate committees and separate EasyChair servers. Submissions use their own format, not LIPIcs: a title page with abstract, then letter-size single-column pages with at least 11-point type and 1-inch margins, where the first 10 must carry the main ideas. Review is lightweight double-blind, proceedings are in LIPIcs, and authors are expected to put a full version online by the conference date. No 2027 call was found on 7 December 2026, so these are the 2026 rules and dates and must be re-checked.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf

Stored length: There is no page limit, but material beyond the title page and the following 10 pages is read at the sole discretion of the program committee (2026 call, the latest published). Read on 2026-12-07 from the 2026 call.

| Skill | What it does |
|---|---|
| [approx-random-topic-selection](skills/approx-random-topic-selection/) | Use when deciding whether a result goes to APPROX or to RANDOM, or fits better at CCC, SODA, ITCS, ICALP or a learning theory venue. Gives scope tests from the joint call. Does not draft or assess correctness. |
| [approx-random-workflow](skills/approx-random-workflow/) | Use when planning an APPROX or RANDOM submission from proof to talk: May deadline, ten-page front, full version online, camera-ready window and travel. Gives a schedule from 2026 dates. Does not predict next year's dates. |
| [approx-random-writing-style](skills/approx-random-writing-style/) | Use when writing the title page and the first ten pages of an APPROX/RANDOM submission so a broad theory and discrete mathematics reader gets the ideas, motivation and comparison. Gives structure and rewrites. Does not check layout. |
| [approx-random-related-work](skills/approx-random-related-work/) | Use when writing the comparison with prior bounds that APPROX/RANDOM requires inside the first ten pages, citing your own work in the third person, and handling concurrent or published overlap. Does not perform the search. |
| [approx-random-experiments](skills/approx-random-experiments/) | Use when an APPROX/RANDOM paper includes simulations, computer-checked constants, numerically solved factor-revealing programs or empirical comparisons and you need to report them soundly. Does not substitute measurements for theorems. |
| [approx-random-reproducibility](skills/approx-random-reproducibility/) | Use when checking that APPROX/RANDOM proofs can be verified by others: completeness of the full version, parameter dependencies, probability bounds and union bounds. Gives an audit for randomized arguments. Does not certify correctness. |
| [approx-random-supplementary](skills/approx-random-supplementary/) | Use when arranging material after page 10 of an APPROX/RANDOM submission: full proofs, appendices, restated theorems and what the committee may skip. Gives placement rules. Does not shrink your front section. |
| [approx-random-artifact](skills/approx-random-artifact/) | Use when an APPROX/RANDOM paper has code, search programs or numerical certificates and you want to share them without breaking anonymity and keep them after publication. Does not imply the conferences evaluate artifacts. |
| [approx-random-submission](skills/approx-random-submission/) | Use when auditing an APPROX or RANDOM PDF before upload: title page, ten-page front, letter paper, 11-point type, 1-inch margins, page numbers, anonymity and the correct EasyChair server. Runs checks. Does not edit. |
| [approx-random-review-process](skills/approx-random-review-process/) | Use when you want to know how APPROX and RANDOM review, what lightweight double-blind means, what is read, and how to interpret a decision. States only what the call says plus labelled judgment. Does not predict outcomes. |
| [approx-random-author-response](skills/approx-random-author-response/) | Use when someone asks about an APPROX/RANDOM rebuttal or wants to react to reviews: no response phase is described, so this covers chair questions, self-found errors and revision planning. Does not invent a channel. |
| [approx-random-camera-ready](skills/approx-random-camera-ready/) | Use when preparing an accepted APPROX or RANDOM paper for LIPIcs by the July camera-ready date: converting from the submission layout, de-anonymising, full version, AI disclosure. Does not state a final page limit, which was not found. |
| [approx-random-oral](skills/approx-random-oral/) | Use when preparing an APPROX or RANDOM talk: a short slot in two parallel tracks, for listeners from approximation and randomness. Gives timing from the 2026 schedule and a slide plan. Does not fix next year's slot length. |
| [approx-random-poster](skills/approx-random-poster/) | Use when turning an APPROX or RANDOM result into a poster for a workshop, institute programme or department event. Gives a layout for ratios, query bounds and constructions. Does not assume these conferences hold posters. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/approx-random/skills/* ~/.claude/skills/
cp -R packs/approx-random/skills/* ~/.agents/skills/
cp -R packs/approx-random/skills/* ~/.gemini/config/skills/
```
