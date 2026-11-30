---
name: fpga-author-response
description: Use when drafting the optional FPGA rebuttal. Answers reviewers' questions with report-backed numbers inside the window. Does not introduce a new design.
---

# FPGA author response

Use this during the rebuttal. The call describes it as an optional response to reviewers' questions. It states no length, so read the form. In 2027 the window was 22 to 27 November, after being moved twice. Verify it on the page that week.

Call: https://www.isfpga.org/call-for-papers/

## Send one?

Yes, if a factual misreading drove a score, if a number from saved reports answers a doubt, or if a champion needs material. No, if every reply would be "we thank the reviewer and will clarify". It is optional.

## Start from what you already have

Build reports answer most of it. Search them before launching anything:

```bash
# Worst slack and utilization for every saved build of one design.
for d in builds/*; do
  printf '%s  ' "$(basename "$d")"; tr '\n' ' ' < "$d/inputs.txt"
  grep -hE -m1 'WNS|Worst Negative Slack' "$d"/*timing* 2>/dev/null | head -1
done
```

Compile only what finishes in two days with time for one failure, and only to answer a question that was asked.

## Form

Group by question, strongest first:

```text
Q: Are Table 3 resources post-route? (R1, R4)
Yes, post-route, median of five seeds, shell excluded. We will add this to
the caption. With the shell: 214k LUT instead of 187k; the ratio to [12] changes
from 1.31x to 1.27x.

Q: GPU baseline (R2)
Measured with the current compiled runtime in 8-bit at batch 1, the latency-
bound case. At batch 32 the GPU is faster; Fig. 9 shows this and Sec. 6.3 says so.
```

Use your own figures. The value of the form is that each answer gives the stage, the rule, and the consequence for the claim, including when the consequence is bad.

## Concede early

If the reviewer is right, say so in the first words and state the narrowed claim. A champion can defend a narrowed claim. Nobody can defend a fight.

## Still blind

No names, affiliations, repository links outside a blinded host, or "in our earlier FPGA paper". A new plot must not carry paths or user names. Grant numbers stay out.

## Not here

A redesigned pipeline, another device family, a new application, a bitstream, or a promise of open-sourcing that you did not declare. If you promise an edit, record it: it must appear in the camera-ready.

## Output

```text
[FPGA rebuttal] send yes/no · limit <n from form> · closes <date AoE>
[Answer 1] <question> -> <stage, rule, number, build id> -> effect on claim
[Answer 2] ...
[Conceded] <point> -> <narrowed claim>
[Compiled now] <builds>, finished: yes/no
[Promised edits] <list>
[Blind check] text and plots: ok
```

## Reverify each cycle

- Window, form limit, and whether rebuttal remains optional.
