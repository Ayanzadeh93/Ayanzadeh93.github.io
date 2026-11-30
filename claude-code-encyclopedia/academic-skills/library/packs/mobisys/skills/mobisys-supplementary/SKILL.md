---
name: mobisys-supplementary
description: Use when deciding what belongs in the 12 MobiSys pages and what in the unlimited appendix that reviewers may ignore. Covers videos and earlier-review summaries. Does not write content.
---

# MobiSys supplementary

Use this when the paper is at fourteen pages and everything seems needed.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## The rule

Twelve numbered pages of main content with figures and tables. Appendix and references have no limit and do not count. Reviewers are not required to read the appendix. A submission whose main content, including any material intended for review, exceeds 12 pages is not reviewed, however long the rest is.

The phrase "any material intended for review" is the trap. An appendix that the paper leans on ("we evaluate robustness in Appendix C") is material intended for review. Write the body so that it stands without it.

## Sort by question

| A reviewer asks | Belongs |
|---|---|
| Does it work, for whom, where, and at what cost? | Body |
| Where does it stop? | Body |
| How is it built, enough to judge? | Body |
| How is it built, enough to copy? | Appendix |
| What exactly did you ask participants? | Appendix, with the summary in the body |
| Per-person, per-device tables | Appendix, with the spread in the body |
| Derivation of the filter | Appendix |
| The twelfth ablation | Appendix or nowhere |

## Getting back to twelve

1. One photo of the prototype, not four.
2. Merge the motivation study and the first evaluation when they use the same setup.
3. Replace confusion matrices by the two confusions that matter.
4. Replace the general background on the sensor by a sentence and a reference.
5. Cut discussion items that promise future features. Keep those that state limits.
6. Report a secondary metric as a clause.

Do not shrink the type. Ten points is the minimum and 55 lines per column the maximum, and a violation may be rejected without review. Text inside figures should be readable at print size too.

## Beside the PDF

- **Summary of earlier reviews.** Optional, uploaded in the system, not in the paper.
- **Videos.** The paper call says requirements for a pitch video by accepted papers will be announced. It does not mention video at submission, so do not rely on one being watched.
- **Code.** Authors are visible, so a plain link is fine. Reviewers may not open it.

## Output

```text
[MobiSys space] body <n> of 12 · appendix <n> · smallest text <pt>
[Body stands alone] yes/no, leaning sentences: <list>
[Moved] <item -> one-sentence result kept>
[Dropped] <items>
[In the system, not the paper] earlier-review summary: yes/no
```

## Reverify each cycle

- The page rule, the line and font limits, and video requirements.
