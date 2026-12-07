---
name: re-review-process
description: Use when explaining how RE'27 research papers are judged, the separate criteria for solution and evaluation papers, and what causes desk rejection. Does not predict outcomes.
---

# RE review process

## Stages visible in the call

1. Title and abstract, then the full paper.
2. Desk checks on length, format and blinding; failures are rejected unreviewed.
3. Double-blind review by the program committee against category criteria.
4. Notification on 14 May 2027.

The call says the committee's role is also to give constructive and actionable feedback. The pages read on 2026-12-07 do not state the number of reviewers per research paper, a scoring scale, or an author response.

## Five criteria, two readings

| Criterion | Solution paper | Evaluation paper |
|---|---|---|
| Novelty | New against the state of the art, contribution clear | New against the literature, extends RE knowledge |
| Potential impact | Stated, convincing, shown by preliminary evaluation | Stated, convincing, representative setting |
| Soundness | Well-motivated design, justified choices, research questions, sound preliminary study, limits | Justified and adequate methods, clear collection and analysis, conclusions follow, threats |
| Verifiability | Reuse and replication guidance, software and data shared | Same |
| Presentation | Understandable to general RE readers, intuition for technical parts | Same |

Choose the category so that the table's column is the one you want to be judged by.

## Score your own draft

Give each row a note: met, partly, absent. Anything absent is a predictable comment.

```text
criterion        status   where in paper      fix
novelty          partly   end of Sec. 2       name closest work and delta
impact           absent   -                   add who acts on result
soundness        met      Sec. 4
verifiability    partly   data statement      add guideline file
presentation     met
```

Entries are an illustration.

## Likely objections by kind of paper

| Paper | Objection | Prepare |
|---|---|---|
| NLP classifier | Dataset tiny, split leaks | Project-wise split, error analysis |
| LLM pipeline | No analyst in the loop evaluated | Small user study or honest scope |
| Interview study | Themes look like common knowledge | What contradicts expectation, with quotes |
| New notation | Nobody but authors used it | A trial by outsiders |
| Survey | Who answered is unknown | Sampling frame and respondent table |

## Desk rejection is mechanical

No argument rescues a paper that runs onto an eleventh page of body text or carries a name in its metadata. Use the submission sweep.

## Output

```text
[Self-review] category <>
[Weakest criterion] <> because <>
[Fix before 1 March] <>
[Desk risks] <list or none>
```

## Reverify each cycle

- Criteria text, process stages, any new response phase.
