---
name: hotos-author-response
description: Use when HotOS authors need to answer objections: no response phase is announced, so in the text, in the camera-ready, and in the room. Does not write rebuttals to reviewers.
---

# HotOS author response

Use this three times.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## 1. In January, in the text

The call announces no response. Therefore the section on the opponent is the rebuttal, written in advance. Collect objections from at least six people with different jobs: kernel developer, operator, theorist, architect, someone from industry, a student. For each write in the form:

```text
OBJECTION   Applications will not change, they never do.
STRENGTH    High. 30 years of evidence, and we cite the best example ourselves.
ANSWER      They do not have to: the runtime in Sec. 4 does. What has to change is one
            library, and its maintainers already changed it twice for less.
LEFT OPEN   Languages without that library.
```

Print three. Keep at least one that has no answer, because it is what the room will talk about.

## 2. In April, in the camera-ready

Three weeks. Change the text where reviewers found the argument unclear or unfair. Do not weaken the claim to please. If an objection is right, say "a reviewer pointed out", and adjust the claim visibly. Do not add evaluation.

If a misunderstanding repeats in two reviews, the sentence before it is guilty.

## 3. In May, in the room

Answers take twenty seconds. Prepare on cards:

| Objection | Short answer | If they insist |
|---|---|---|
| Nobody will deploy it | Who would first, and why | "Agreed, then the question is ..." |
| Tried in the 1990s | What changed, in a number | Credit |
| Hardware will solve it | When, and what until then | |
| It is a policy matter | Which mechanism policy lacks | |
| Security | The attack you fear | "Open. Problem 4 in the paper" |
| Show me numbers | The envelope | "That is the paper I hope you write" |

Phrases to use: "That may be right." "What would convince you?" "Then step 3 fails; does the conclusion still hold?" Phrases to avoid: "As I said", "in our prototype", "future work".

Someone writes down objections while you speak: your second invitation pays for itself here.

## If a response phase is announced

Check the form in March. If there is one: answer the two objections which concern the argument itself, concede where due, one page, anonymous.

```bash
T=objections.txt; test -s "$T" || { echo "STOP: write objections.txt first"; exit 1; }
for k in OBJECTION STRENGTH ANSWER 'LEFT OPEN'; do echo "$k: $(grep -c "^$k" "$T")"; done
awk '/^LEFT OPEN/{f=1;next} /^[A-Z]/{f=0}' "$T" >/dev/null; grep -A1 '^ANSWER' "$T" | grep -nEi 'future work|prototype shows|obviously' && echo "LOOK: these are not answers"
```

## Output

```text
[HotOS answers] collected from <roles, n>
[Printed] <3> · [Without answer] <x>
[April] clarified <n>, conceded <n>, claim kept
[Cards] <n>, note taker <second author>
[Response phase] none announced, checked on <date>
```

## Reverify each cycle

- Whether the form or a mail announces a response.
