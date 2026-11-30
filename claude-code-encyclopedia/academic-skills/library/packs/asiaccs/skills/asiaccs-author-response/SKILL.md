---
name: asiaccs-author-response
description: Use when writing the AsiaCCS rebuttal or the response that goes with a round 1 major revision. Handles ethics and artifact questions first. Does not introduce new attacks.
---

# AsiaCCS author response

Use this in the rebuttal window (8 to 12 March 2027 for round 2), or for a revision due 12 February 2027.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

The call says that rebuttals are limited in length, without a number. Read the form. Reviewers may continue the discussion in the system afterwards, so keep looking until the decision.

## Order

1. **Ethics and disclosure.** One paragraph of facts: dates, whom, result. The committee may reject for ethics regardless of scores.
2. **Artifact.** If the link failed, the new one, anonymous, with the time it was repaired.
3. **Threat model.** The cell that was doubted, and evidence that it is realistic.
4. **Adaptive attacker.** What you tried against yourself.
5. **The closest work.** Difference in mechanism, one sentence.
6. Specific questions by reviewer.

```text
Ethics (R1). Reported to the vendor on 12 June; fix shipped 3 September; no test touched
accounts other than ours. Appendix B will state this with the identifier after review.

Threat model (R2): "needs root". It does not. Step 1 runs as an unprivileged app with no
permissions (Sec. 3.1, Tab. 1, row 1). Root is used only on our measurement device.

Adaptive (R3). An attacker who spaces requests over 24 h lowers our recall from 94% to
61% (measured after submission, at your request). We will report this as the limit.
```

Facts here are invented. Follow the form: statement, place, consequence. The third one gives away ground, and is what makes reviewers trust the others.

## Length

Draft without limit, then cut to the two points that decide and one line for each of the others. Reviewers update scores for facts, seldom for tone.

## Never

Identity, including CVE credits. New attacks or targets not asked for. Threats to publish elsewhere. Contact with committee members outside the system. Text aimed at a model.

## Major revision response

Table first: requirement quoted, done, place, result, claim changed. Then a paragraph each. Marked copy. Updated Open Science and Ethics appendices. Everything stays anonymous. It goes to the first round's server. Requirements about experiments are met with the experiment, or with a convincing impossibility, not with text.

```bash
wc -w rebuttal.txt
grep -nEi 'CVE-[0-9]|our (previous|earlier)|github\.com|@[a-z]|ignore (all|previous)' rebuttal.txt || echo "no risky pattern"
```

## Output

```text
[AsiaCCS response] rebuttal <words of limit> / revision due <date>
[Ethics] facts given · [Artifact] link checked from outside <time>
[Threat cell] <x> -> evidence · [Adaptive] <result, limit admitted>
[Ground given] <claim reduced>
[Anonymous] yes · [System watched until] <date>
```

## Reverify each cycle

- Length on the form, the window, and interaction afterwards.
