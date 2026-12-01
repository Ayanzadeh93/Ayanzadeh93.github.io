---
name: ches-author-response
description: Use when writing the TCHES rebuttal in its six days, the requirement document of a major revision, or a mail that asks approval to resubmit. Uses stored sessions. Does not promise silicon.
---

# CHES author response

Use this from 23 to 28 February or 23 to 28 May 2027, and at two other moments.

Submission page: https://ches.iacr.org/2027/papersubmission.php

## Rebuttal

The page gives no length and no content rule: see the system. Reviewers are experts. Short and numerical.

Stored sessions answer most: second device, other order, other key. Give number, setup, and file. New captures in six days are possible on a stable bench. Label them, describe the session, and do not rest the case on them.

```text
R2: "single board". Table 4 has boards A, B, C (two batches). Profiling A, attacking C:
94% instead of 99%, 31 traces instead of 12. The abstract quotes the 12; it will quote both.

R1: "is the second-order leak from the comparator?" Yes. With the comparator masked
(session 0412, not in the paper, 2 M traces) it disappears below 4.5. We can add the curve.

R3: "randomness". 312 bits per S-box layer (Sec. 5.3), 1.9x of [21]. At equal randomness
the throughput advantage shrinks from 2.4x to 1.7x. That sentence belongs into Sec. 6.
```

Invented numbers. Imitate: the unfavourable number given without being asked.

If someone is right about the setup: agree and propose the measurement that a revision would contain, with number of traces, devices, and days.

## Requirement document (Major Revision)

| # | Requirement, verbatim | Done | Where (annotated version) | Result | Consequence for claims |
|---|---|---|---|---|---|

Reviewed mainly against this list. One row each, then others. Add sessions used. Put the original submission and annotated version into the same archive, anonymous, and the id in the comments field.

Space may grow as reasonably required. Do not use it for another attack.

## Approval mail (R&R, Reject)

To the Editors-in-Chief, a week before. Contents as required: title, CHES year, issue, and id of the previous submission; draft; document with differences and how reviews have been addressed or considered. First sentence: what is now true that was not true before. Do not argue with the decision.

## Anonymity

In rebuttal and revision documents as well. Look at photographs too.

```bash
T=rebuttal.txt; test -s "$T" || { echo "STOP: $T is missing or empty"; exit 1; }
wc -w "$T"; grep -nEi 'our (previous|earlier|lab|group)|github\.com|eprint|@' "$T" && echo "LOOK: identity"
grep -nEi 'will (be )?(tape|fabricat|buy|order)|new (chip|board) (arrives|will)' "$T" && echo "LOOK: promises of hardware"
grep -cE '[0-9]' "$T" | sed 's/^/lines with numbers: /'
```

## Output

```text
[CHES response] rebuttal / requirements / approval mail, due <date>
[From stored sessions] <n> · [New captures] <n, labelled>
[Unfavourable numbers volunteered] <n>
[Proposed revision] <measurement, traces, devices, days>
[Requirements] <n of n>, claims changed <n>
[Identity] text, files, photographs clean
```

## Reverify each cycle

- Rebuttal days and what the mail must contain.
