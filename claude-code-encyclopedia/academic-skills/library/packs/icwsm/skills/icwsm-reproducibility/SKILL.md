---
name: icwsm-reproducibility
description: Use when documenting an ICWSM study so others can check it despite platform restrictions: collection code, identifiers, model versions, seeds, codebooks and the mandatory checklist. Does not release data.
---

# ICWSM reproducibility

## The checklist is the formal vehicle

Every submission type needs the completed paper checklist, which covers broader impact, ethics and methodological rigour. Rules on the submit page:

- keep it unaltered, with no question removed;
- put it as the first section after the references and before any appendix;
- a short supplementary discussion of answers is allowed;
- checklist and discussion are outside the page limit;
- a paper without it is desk rejected.

Take it from the Overleaf or PDF template linked on the submit page, not from an old paper or another conference.

## Answering well

Answer every question; "no" or "not applicable" with a reason is acceptable practice in checklists of this kind and far better than a hopeful "yes". Point to the section that supports each "yes".

## What to record in social media work

| Record | Because |
|---|---|
| Access method, endpoint or tool, dates of collection | access terms and results change |
| Query strings and seed accounts, exactly | they define the population |
| Counts after each filter | readers can see attrition |
| Deleted or unavailable item handling | recollection will differ |
| Classifier or LLM version, prompt, thresholds | outputs drift |
| Random seeds, software versions | reruns |
| Codebook and agreement | labels are the measurement |

## A pipeline log you can paste into the paper

```text
collected      <n> posts, <n> accounts   (<date> to <date>)
after language filter   <n>
after bot filter        <n>   rule: <rule>
after dedup             <n>
analysed                <n>
```

Fill it from code output, never by memory.

## When raw data cannot travel

Platform terms and participant protection often forbid sharing text. Alternatives: item identifiers with a rehydration script, aggregated tables behind each figure, synthetic examples with the same fields, or controlled access on request. Say which and why. Identifiers decay as posts are deleted, so aggregates matter.

## Make figures regenerable from aggregates

```bash
python figures.py --input aggregates/ --out figs/
diff <(cat figs/table2.csv) results/table2_in_paper.csv && echo "table 2 matches"
```

The file names are yours to define.

## Hosted models

Save raw responses. Report the collection period of model calls. If the model is retired, saved outputs let others verify your downstream analysis.

## Output

```text
[Checklist] complete yes / no, unaltered yes / no, position ok
[Unsupported yes answers] <list>
[Filter counts] scripted yes / no
[Sharing plan] text / ids / aggregates / request
```

## Reverify each cycle

- Checklist template version.
