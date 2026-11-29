---
name: imwut-submission
description: Use when auditing an IMWUT submission before a cycle deadline. Checks the ACM Large template, double-blind anonymization, the ethics certification that can desk-reject the paper, and study-ethics details for human subjects. Does not write the revision.
---

# IMWUT submission

Use this for a new IMWUT paper or a major revision. Presentation at UbiComp is after acceptance, not this upload.

- Guidelines: https://dl.acm.org/journal/imwut/author-guidelines
- How to submit: https://dl.acm.org/journal/imwut/how-to-submit
- Ethics and anonymization: https://dl.acm.org/journal/imwut/author-policies

## Cycle

New submissions are listed for 1 February, 1 May, and 1 November, 23:59 Anywhere on Earth. 1 August is for resubmissions after a major revision, not for new papers. A major revision can return at one of the next two deadlines. Confirm the year. The site closes on the deadline. The page says no extensions.

There is no hard page limit. About 8,000 to 10,000 words, not counting references or figures, is described as appropriate. Much longer or shorter papers get extra scrutiny. Use the ACM Large template. The abbreviated title is Proc. ACM Interact. Mob. Wearable Ubiquitous Technol. Placeholder volume metadata is acceptable at review. Do not expect a two-column conference rejection for a minor template slip. The editors say minor formatting is fixed after acceptance. Ethics and anonymity are not minor.

## Ethics gate

The submission form has an ethics certification box. IMWUT says no paper will be accepted for review if that box is not ticked, and a submission that fails the ethics policy or does not give enough information to check it will be desk-rejected.

Ticking the box is not the paper's ethics statement. If people took part, run `skills/shared/study-ethics/` and write in the PDF: who, what they were asked, consent, compensation, and whether an ethics board approved or exempted the protocol. Do not invent the approval. In the anonymous file, do not name the university or the protocol number.

Research with human participants also has to match the ACM policy on human participants. The current IMWUT page points at it.

## Anonymity

Remove names and affiliations from the title and header. Omit acknowledgements. Remove identifying PDF metadata. Cite prior work in the third person. The policy page has the rest of the exceptions. Read it. Do not improvise.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Ethics box unticked | Not sent for review | Tick it only if the statement is true |
| Human study and no consent, pay, or review statement | Desk reject under the ethics policy | Write the true statement from `study-ethics` |
| Ethics statement names the institution | Anonymity failure | Generalize it |
| New paper uploaded on 1 August | The deadline is revisions only | Wait for 1 November, or 1 February |
| A one-page conference rebuttal instead of a revision | Wrong genre | Answer in the revision the decision asked for |
| Public author URL in the review PDF | Anonymity failure | Remove it |

## Output

```text
[IMWUT] ready / blocked
[Deadline] <date> new / revision-only
[Words] <count excluding references and figures, or not counted>
[Ethics box] ticked / not ticked
[Study ethics in the PDF] not a human study / complete / missing
[Anonymity] clean / hits
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The four deadlines and which one accepts new papers.
- The ethics policy wording. It is the desk-reject rule.
- The anonymization exceptions on the policy page.
- ACM open-access charges. They are not a reason to change the PDF, but the corresponding author needs to know.
