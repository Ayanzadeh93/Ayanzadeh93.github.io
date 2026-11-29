---
name: study-ethics
description: Use when a paper involves people, recordings, or disability communities. Checks consent, compensation, ethics review, and what an anonymized submission may say. Does not give legal advice or invent an IRB approval.
---

# Study ethics

Use this for studies, interviews, deployments, and any paper about people. It does not replace the venue checklist. IMWUT, CHI, CSCW, ASSETS, and TACCESS care about this directly. A vision benchmark paper usually does not, unless the data contains people.

This is not legal advice. The ethics board, the funder, and the current venue policy decide. If those documents are not open, say the check is incomplete.

## What the paper has to be able to say

- Who was asked, and what they were asked to do.
- Whether an ethics board or an equivalent review happened. If it did not, say that, and why.
- What people were told, including that they could stop.
- How they were paid or otherwise compensated. Unpaid work needs a reason, not silence.
- What was recorded, how long it is kept, and what a reader of the paper can see.
- For disability research: which people were involved in the work, in specific terms. If they were only imagined users, say that. Do not describe the work as speaking for a community.

The anonymized review PDF may confirm that review happened. It may not name the university, the protocol number, or the lab if that identifies the authors. Put those details back in the camera-ready version if the venue allows acknowledgements there.

Do not invent quotes, participant counts, or an approval number.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Human subjects and no statement about ethics review | Some venues desk-reject. IMWUT says a missing ethics certification can be desk-rejected. Confirm the venue. | Add the true statement, or say review was not required and why |
| Consent described as "participants agreed" with no task | A reviewer cannot judge the study | Name the task and what people were told |
| Compensation omitted | The study is not reproducible as a social fact | State the pay, or that there was none |
| Quotes that are not in the notes | Fabricated evidence | Delete them |
| Ethics statement names the institution in a double-blind PDF | Identity leak | Generalize it until camera-ready |
| Disability paper claims a community result from a proxy or a simulation | The claim is larger than the study | Narrow the claim |

## Output

```text
[Study ethics] complete / incomplete / not a human study
[People] <who, or none>
[Ethics review] done / not required / not stated
[Consent and compensation] stated / missing
[Identity in the review copy] clean / hits
[Claims larger than the participants] <list or none>
```

## Reverify

- The venue's ethics rule. IMWUT's current policy is at https://dl.acm.org/journal/imwut/author-policies
- The ACM policy on research involving human participants, if the venue is ACM.
- The users' own ethics-board letter. Do not treat this skill as that letter.
