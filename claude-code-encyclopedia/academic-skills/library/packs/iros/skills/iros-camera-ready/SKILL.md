---
name: iros-camera-ready
description: Use after an IROS acceptance to produce the final PaperPlaza PDF. Removes the anonymous censor, restores authors, and adds only the edits the response promised. Does not add a new experiment.
---

# IROS camera-ready

Use this only after acceptance. The talk is `iros-oral`.

The 2026 snapshot sets final papers on 16 July 2026. Confirm on https://2026.ieee-iros.org/contribute/call-for-papers/. The review file was anonymous. The archived file is not.

## The version that will be published

1. Remove the `censor` package or whatever anonymized the author block. Restore names and affiliations.
2. Apply the response edits you promised. Do not add a run.
3. Keep the same template. The 8-page cap, including references, still applies unless the final-paper mail says otherwise. Do not assume you may buy a ninth page. The 2026 call says there is no paid extra page.
4. Stay under 6 MB unless the final instructions raise the cap.
5. Replace anonymous code links with the public ones `iros-artifact` cleared.
6. Submit the copyright or e-copyright form the mail names. The PDF is not that form.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Censor still on | The published PDF has no authors | Remove it and recompile |
| A new experiment that was not in the submission or the response | The paper changed after review | Remove it |
| A ninth page added because another conference allows it | Over the IROS cap | Cut it |
| File over the final size cap | Upload failure | Compress figures |
| Promised code link that 404s | The camera-ready promise is false | Fix the link or delete the sentence |

## Output

```text
[IROS camera-ready] ready / blocked
[Names restored] yes/no
[Pages] <count> including references
[File size] <MB>
[Promised edits] <done or missing>
[Copyright form] submitted / not submitted
```

## Reverify each cycle

- The final-paper deadline and timezone.
- Whether the page cap changes after acceptance. Do not assume it does.
- The copyright form.
- https://2026.ieee-iros.org/contribute/call-for-papers/
