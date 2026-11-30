---
name: wsdm-workflow
description: Use when planning WSDM work from abstract to Hong Kong, including the Findings choice and the author registration deadline. Keeps the calendar. Does not write sections.
---

# WSDM workflow

Use this to keep dates that live on different pages.

Call: https://www.wsdm-conference.org/2027/cffp.html · Registration: https://www.wsdm-conference.org/2027/registration.html

## WSDM 2027 as read on 29 November 2026 (11:59 pm AoE)

| Event | Date | Page |
|---|---|---|
| Full abstract | 17 August 2026, passed | Call |
| Full paper | 24 August 2026, passed | Call |
| Full notification | 2 November 2026, passed | Call |
| Short paper | 17 November 2026, passed | Short call |
| Short notification | 18 December 2026 | Short call |
| Author registration, Main and Findings | 17 December 2026 | Registration |
| Early Bird ends | 3 January 2027 | Registration |
| Camera-ready | To be announced | Call |
| Conference, Hong Kong | 15 to 19 February 2027 | all |

The row people miss is author registration. It is earlier than Early Bird, it is not on the call, and a paper with no valid registration risks exclusion from the proceedings.

The calls for full papers, short papers, demos, the doctoral consortium, Industry Day, workshop proposals, tutorials, and the Cup were closed when this was read. Two doors were still open, both until 30 November 2026: papers for the accepted workshops (latest date, organizers decide: https://www.wsdm-conference.org/2027/accepted-workshops.html) and WSDM Day, a 2-page single-blind abstract on agents that may also be under review elsewhere (https://www.wsdm-conference.org/2027/cfp.html). For the next edition, keep the shape: abstract in mid-August, paper a week later, decision in early November. Dates for 2028 were not published.

## Summer plan

**April to May.** Data access and its legal terms. Log data, crawls, and platform data take longest to clear.

**June.** Baselines run with a tuning budget equal to yours. A July surprise from a strong baseline still leaves time.

**Early July.** Ethics section drafted. It often changes the experiment: a subgroup analysis, a misuse test, a filter.

**Late July.** Text complete. Read the nine pages without the appendix, since there is none outside them.

**Abstract week.** Authors, order, conflicts in CMT, each author's count of submissions, ORCID. No changes after this.

**Paper week.** PDF fonts embedded, uploaded, downloaded from CMT, opened on another computer.

**September to October.** Silence. The call describes no rebuttal. Prepare the public repository and the poster for either outcome.

**Decision day.** Main: proceed. Findings: commit or withdraw. Reject: choose the next venue, with the Web Conference and SIGIR cycles in view.

## Failures of planning

- The author who knows the crawl is added on 18 August. Not permitted.
- The registrant is a student. Student registrations cannot cover papers.
- The registrant is not an author of the second paper. The fee is not refunded and the paper is not covered.

## Output

```text
[WSDM plan] stage <name> · next date <AoE> from <page>
[Locked authors] yes/no, since <date>
[Data terms] cleared <date>
[Ethics section] drafted / reviewed
[Registration] covering author <name>, type <3/5-day non-student>, by 17 December equivalent
[If Findings] decision <x>
```

## Reverify each cycle

- All dates on both pages. They are maintained separately.
