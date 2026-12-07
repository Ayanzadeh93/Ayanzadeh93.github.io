---
name: re-author-response
description: Use when an RE author wants to answer reviewers: no research-track response is listed for RE'27, so this covers prevention, the artifact rebuttal round and resubmission letters. Does not contact chairs.
---

# RE author response

## What is and is not there

The research track dates for RE'27 go from the 1 March submission to the 14 May notification with no response window, and the pages read on 2026-12-07 describe none. Do not wait for one. If the system later invites a response, follow its instructions over this skill.

## Answer reviewers before they ask

Write a private list of the five objections you would raise, and place each answer where a reader meets the doubt.

| Objection | Where to answer |
|---|---|
| Why not an existing technique? | Introduction, one sentence naming it |
| Are participants representative? | Design, participant table |
| Is the dataset adequate? | Design, with its limits |
| Would practitioners use it? | Discussion, with what you observed |
| What can I check? | Data Availability Statement |

## The one rebuttal you will have

Artifact evaluation uses EasyChair's rebuttal feature with exactly one round. Structure it per reviewer comment:

```text
R2.3  "Installation fails at step 4."
Cause:  missing system library on Ubuntu 22.04.
Fix:    added to Dockerfile; README step 4 updated.
Check:  `make smoke` prints "42 links" (about 3 min).
Version: DOI <new version>.
```

Numbers and file names here are illustrations. Thank briefly, then be exact. There is no second chance to clarify.

## Turning reviews into the next version

1. Wait a day.
2. Sort comments: misreading, missing evidence, missing positioning, out of scope for you.
3. For each misreading, change the text that allowed it.
4. For missing evidence, estimate the cost and decide the next venue by it.

```text
comment                      class             action              cost
"unclear who uses output"    misreading        rewrite Sec. 1      1 day
"only students"              missing evidence  recruit analysts    2 months
```

## Shepherding or conditions

The call warns that accepted papers may require editing for clarity before publication and presentation. If your acceptance comes with such a requirement, answer it with a change list: request, change made, page. That is the nearest thing to a response letter in this process.

## Output

```text
[Situation] pre-submission / artifact rebuttal / conditions on accept / rejected
[Items] <n>
[Response or plan]
1. <comment> -> <action, evidence>
```

## Reverify each cycle

- Whether a research response phase exists, artifact rebuttal rules.
