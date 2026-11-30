---
name: ics-author-response
description: Use when writing the ICS rebuttal within its 3-day window. Leads with causes and recorded numbers and keeps anonymity. Does not add mechanisms.
---

# ICS author response

Use this with `ics-review-process` done. The pages state no length for the response. Read the form before writing. Windows in 2026: 10 to 12 February and 24 to 26 March.

Call: https://dipsa-qub.github.io/ICS2026-webpage/call-for/call-for-papers.html

## Three days

**Day 1, morning.** Triage. Start the runs. **Afternoon.** Answer what is in the paper, with page and line. **Evening.** One-sentence answers for all points with effect 3.

**Day 2.** Runs back. Check each with the record: same commit, flags, inputs, binding. Write numbers with their conditions. A co-author who did not write attacks the draft.

**Day 3.** Cut by a third. Anonymity. Submit by noon.

## Form

Cause first, evidence second, consequence last.

```text
[R2] Why 3.1x when bandwidth only doubles?
Half of the gain is bandwidth (2.0x, model in Sec. 3). The rest is TLB: page walks
fall from 11% to 1% of cycles (counter in our records; we will add it to Fig. 6).
With huge pages enabled for the baseline the gain is 2.2x. We will report both.

[R1, R4] Vendor library version
We reran with the current release: it improves 9% on Table 4's large sizes. Our
geometric mean changes from 1.42x to 1.33x. No ranking changes.
```

Numbers here are illustrations. Use yours. Each ends by saying what the claim becomes, even when smaller. Reviewers defend authors who reduce their own number.

## For "surprising" results

Two lines of the model and one counter beat a paragraph of assurance.

## For novelty

State the mechanism difference in fifteen words, then the regime where it changes the result.

## Avoid

- new mechanisms, or an extra machine nobody asked about
- predictions presented as measurements
- "this will be in the final version" for something not started
- links, names, center names, allocation names
- arguing with scores, or guessing who wrote what
- telling members outside the system. It ends the paper.

## Check

```bash
wc -w rebuttal.txt; wc -m rebuttal.txt
grep -nEi 'our (previous|earlier)|github|cluster at|[A-Z]{3,}-[0-9]+|university' rebuttal.txt || echo "no identity pattern"
grep -nE '[0-9](x|%)' rebuttal.txt   # each must have a run id in your notes
```

## Output

```text
[ICS rebuttal] closes <date, zone> · length <n> of <limit on form>
[Answers] <reviewers: cause -> evidence (run id) -> claim now>
[Smaller claims] <old -> new>
[New runs] verified against record <n of n>
[Promises] <list, all started>
[Anonymous] yes · submitted <time>
```

## Reverify each cycle

- Window, limit, and instructions on the form.
