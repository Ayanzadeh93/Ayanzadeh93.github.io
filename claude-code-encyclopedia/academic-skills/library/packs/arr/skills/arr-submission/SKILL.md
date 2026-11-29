---
name: arr-submission
description: Use when uploading a long or short paper to ACL Rolling Review for later commitment to ACL, EMNLP, NAACL, or EACL. Checks the content-page cap, Limitations, review mode, the Responsible NLP checklist, anonymity, dual submission, and resubmission rules including meta-review 1 and 1.5. Does not commit the paper to a conference.
---

# ARR submission

Use this for the OpenReview upload. Picking ACL, EMNLP, NAACL, or EACL is `arr-commitment`. Do not treat a conference date as the upload deadline until both calls are open.

- Call: https://aclrollingreview.org/cfp
- Checklist: https://aclrollingreview.org/authorchecklist
- Responsible NLP checklist: https://aclrollingreview.org/responsibleNLPresearch/

## Format gate

Long papers are 8 content pages. Short papers are 4. Limitations, an optional ethics section, and references sit outside that cap. Confirm the current call before you rely on those numbers.

The paper needs a section titled **Limitations**, after the conclusion and before the references. It discusses limits of the work already in the paper. New methods, analysis, figures, or results there are a desk reject, as is leaving the section out.

If you include ethics, title it **Ethical considerations** so the page count can be checked. Limitations, ethics, references, and appendices stay in the same PDF. Appendices are two-column unless a math-heavy section cannot be read that way.

Build with the ACL style and review mode on. Run [aclpubcheck](https://github.com/acl-org/aclpubcheck) if it is available, and treat its format errors as blockers. Do not edit the style file. Remove leftover revision comments. Hidden text, or any text aimed at a machine reader rather than a person, is a desk reject.

## Anonymity

No author names or affiliations. Cite your own papers in the third person: "Smith previously showed (Smith, 1991)," not "We previously showed." The supplement is anonymous too. No public repository URL, and no Dropbox-style link that can track who opened it.

Acknowledgements during review may disclose generative AI use only. People and grants wait for camera-ready. If there is nothing to disclose, omit the section.

Author additions or removals go in the form field **Justification for author changes**. Do not put that text in the revisions PDF. It identifies you.

## The form

The Responsible NLP checklist is a form. A "yes" needs a section. A "no" needs a reason. Checking yes on every line, including questions that do not apply, has been grounds for desk rejection since December 2024.

The preprint answer "We do not intend to release" is binding. If you might post during review, choose the option that says you are considering it.

Every coauthor needs the OpenReview profile the current cycle requires. A 2026 policy page required ORCiD and discussed a cap of 20 submissions per author per cycle and 5 as first author. Confirm the cycle.

## Dual submission and commitment

ARR will not review a paper that is already under review at a journal or another conference, and you may not send it elsewhere during the ARR review period. A commitment counts as being under review.

- While an ARR cycle is active, do not commit the paper.
- After you commit, and until that venue decides or you withdraw, do not submit a revision to ARR.

Concurrent papers by an overlapping author set, on a related topic, must cite each other anonymously and be uploaded in the concurrent-submissions field. The call also points at an ACL limit of about 10% reused tokens and no overlap in the stated contributions. Confirm the current ethics page before you treat 10% as a counted test.

## Resubmission

Link the previous ARR paper, including one that was desk-rejected. Summarize the changes and answer each review point. A meta-review of **1.5** cannot come back in the next cycle. A meta-review of **1** cannot be resubmitted. The same PDF cannot be sent again. A different topic cannot be labeled as a resubmission. Ignoring the last round can be desk-rejected.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| No section titled Limitations, or new results inside it | Desk reject | Add the section, and keep new work out of it |
| Content past 8 pages (long) or 4 (short) | Desk reject when the call says so | Cut the body. Do not shrink the style |
| Names, "we previously showed," a tracking link, or a public repo URL | Desk reject | Third person, and delete the link |
| Hidden text or a modified style file | Desk reject | Rebuild from the template and pubcheck |
| Checklist filled with yes on every line | Desk reject since December 2024 | Point at sections, or justify a no |
| Commit while ARR is active, or a new ARR version while a commitment is open | Desk reject | Wait, or withdraw one of them |
| Resubmission with no prior link, a score of 1, or a 1.5 sent the next cycle | Desk reject | Link it, skip the forbidden cycle, or do not resubmit a 1 |
| Author-change story inside the revisions PDF | Anonymity break | Move it to the form field only |

## Output

```text
[ARR] ready / blocked
[Track] long / short
[Content pages] <count> of <cap>
[Limitations] present / missing / contains new results
[Review mode and pubcheck] pass / fail / not run
[Links] none / tracking or public repo
[Checklist] complete / misleading / missing
[Dual submission or open commitment] clear / blocked
[Prior ARR] not a resubmission / linked / missing
[Meta-review] none / <score> / resubmit allowed: yes/no
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- Page caps and which sections are outside them.
- Limitations placement, appendix columns, and pubcheck.
- Preprint, concurrent-submission, and dual-submission questions.
- Meta-review 1 and 1.5 resubmission bans.
- OpenReview profile rules and any per-author cap.
- The commitment deadline. It is not this upload. Use `arr-commitment`.
