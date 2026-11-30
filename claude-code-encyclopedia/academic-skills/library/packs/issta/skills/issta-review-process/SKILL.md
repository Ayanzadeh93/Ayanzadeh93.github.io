---
name: issta-review-process
description: Use when ISSTA early rejects, reviews, or a major revision contract arrive. Reads criteria by type, estimates four weeks, and chooses the next venue. Does not write answers.
---

# ISSTA review process

Use this on 22 March and on 20 April.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Structure

Area chair per paper, two reviewers, a third unless both are negative. Further reviewers if expertise or agreement is lacking. The whole committee decides. Outcome: accept, major revision, reject. On 17 June the final answer for revisions.

## Read by criterion of your type

| Type | Criteria | A comment outside them |
|---|---|---|
| Research | Importance, originality, soundness | "No industrial use" |
| Experience | Importance and scope, insights and evidence, perspective | "No new technique" |
| Replicability | Comprehensiveness, validity, perspective, artifact | "Only confirms" |
| All | Verifiability, presentation | |

Comments outside are answered by quoting the criterion, once, politely. The area chair reads it.

## What the score means

Two negative first reviews end the paper. If you received a third review, at least one was not negative. Write for that one: give arguments they can repeat in the discussion.

## Kinds of objection in this field

- **Oracle**: "how do you know they are bugs?" Strongest. Triage log.
- **Baseline**: "tool X would find these". Was it run? On their settings?
- **Benchmark**: contamination, old, small.
- **Attribution**: "is it the model?" Ablation.
- **Statistics**: repetitions, one subject dominating.
- **Novelty**: "combination". Say which step could not exist before.
- **Cost**: tokens, hours, human minutes.

Count them. Two reviewers with the same objection is a fact about the paper.

## Major revision is a contract

Items listed by reviewers. You agree or not. Four weeks. They check if each is properly addressed or a deviation explained. Before agreeing:

| Item | Days | Machine hours | Result may hurt? | Space (pages) |
|---|---|---|---|---|

Total days over 20 with the people available: ask the area chair through the system whether a reduced version would do, before the work. Machine hours first, as they cannot be compressed.

Title and authors stay even if an item changes the claim.

## Reject

ICSE, ASE, and FSE deadlines alternate over the year, ICST in autumn, OOPSLA in autumn and spring, security venues. Chairs of overlapping conferences may exchange lists, so withdraw nothing and submit nothing in parallel. Take the triage and the fixed oracle comments with you. They do not depend on the venue.

## Suspicion

If you find evidence that a review is careless or machine-written, report place and fact to the chairs. It does not replace the answer.

## Output

```text
[ISSTA decision] early / accept / major / reject
[Objections] oracle <n>, baseline <n>, benchmark <n>, attribution <n>, statistics <n>, novelty <n>, cost <n>
[Outside criteria] <n, quoted>
[Contract] items <n>, days <n>, machine hours <n>, may hurt <n> · agree / ask / decline
[Next venue] <x, date>
```

## Reverify each cycle

- Number of reviewers and the revision window.
