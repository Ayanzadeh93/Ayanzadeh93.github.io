---
name: fc-oral
description: Use when building or rehearsing a talk for Financial Cryptography, a mixed research and practitioner audience. Suggests structure and timing from past programs. Does not make slides or state an unpublished slot length.
---

# Financial Cryptography oral

## Slot length

The FC27 pages read on 2026-12-07 give no talk length, and no FC27 program page was available. The FC26 program put five papers, some of them short, in sessions of 75 minutes. That works out to about 15 minutes per paper including questions and changeover, as an observation about last year and nothing more. Wait for your session chair's instructions.

Sources: https://fc26.ifca.ai/program.html · https://fc27.ifca.ai/cfp.html

## A plan for about 12 minutes of speaking

| Minutes | Content |
|---|---|
| 0 to 2 | The system, who relies on it, the failure in one picture |
| 2 to 3 | Your result in one sentence |
| 3 to 7 | The idea, on the running example |
| 7 to 10 | Evidence: one table or plot, one number the room will remember |
| 10 to 12 | Limits, what changes for builders, what is open |

Cut proofs to the key trick. Cut the related work slide to one line about the closest alternative.

## Attack talks

Say first what has been fixed and what has not. Do not demonstrate live against a deployed system. Use a recording on a local fork. Do not show real users' addresses or identities on slides.

## Interests

If you declared a financial interest in the paper, say it on the title or last slide too. It is good practice, not a stated talk rule.

## Questions to rehearse

- Does this still hold after the latest protocol upgrade?
- What happens if the attacker controls more than you assumed?
- Is this profitable once fees and competition are counted?
- Why not use the existing scheme with a committee or trusted hardware?

## The rump session

FC27 keeps its informal evening rump session with talks of 5 minutes on work in progress and off-the-cuff ideas, open to any attendee, submitted to the rump session chair at the conference. It is a good place for the follow-up result you could not fit.

## Output

```text
[Slot] <minutes from chair, or assumed>
[One sentence] <result>
[Slides] <n>, timed at <min>
[Cut list] <what drops if short>
[Likely questions] <3 with answers>
```

## Reverify each cycle

- Program, slot length, remote presentation rules.
