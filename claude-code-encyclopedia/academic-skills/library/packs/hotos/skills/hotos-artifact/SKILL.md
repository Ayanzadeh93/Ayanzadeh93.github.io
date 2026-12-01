---
name: hotos-artifact
description: Use when deciding what to release with a HotOS paper so that others can start: problem list, benchmarks, traces, envelope script. No evaluation exists. Does not build a prototype.
---

# HotOS artifact

Use this after acceptance, in an afternoon.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## There is no artifact evaluation

The call mentions none, and asks for no code. What the workshop publishes: revised versions online to registered attendees beforehand, and afterwards papers on the site, with slides and in some cases a summary of the discussion.

The success of a position is measured by the papers of others. So release what lowers their first step.

## A starter, not a system

| Item | Size | For |
|---|---|---|
| `PROBLEMS.md` | 1 page | Ten problems, each with why it is open, first step, and what would count as progress |
| `envelope.py` | 40 lines | Constants on top, anybody can insert theirs |
| `bench/` | small | The measurement of the crack, one command |
| `trace/` | if permitted | Sample, schema, licence, what is missing |
| `OBJECTIONS.md` | 1 page | Objections with names of those who raised them, if they agree, and answers |
| `FOLLOWUPS.md` | grows | Papers which tried it, also those which failed |

`OBJECTIONS.md` is written on the train home. It becomes the most read file.

## Licence and place

Permissive. A repository under an account which will exist in five years. Archive a version for the citation. No registration.

## During review

Nothing. Double blind, no supplement, and a public repository under the review name would defeat the rule. If code is already public under another name, the paper does not mention it.

```bash
test -d starter || { echo "STOP: no starter folder"; exit 1; }
for f in PROBLEMS.md envelope.py OBJECTIONS.md LICENSE README.md; do test -s "starter/$f" || echo "missing $f"; done
[ -s starter/envelope.py ] && python3 starter/envelope.py >/dev/null && echo "envelope runs"
grep -cE '^(#+|[0-9]+\.|-) ' starter/PROBLEMS.md 2>/dev/null | sed 's/^/problem entries: /'
grep -RInEi 'confidential|internal only|do not distribute' starter | head -3 && echo "LOOK: confidential marks"
```

## Experience papers

Data usually cannot leave. Release the classification scheme, the questionnaire, the counting script on invented input. Others can apply it in their organization and compare, which is how such a paper opens a line of inquiry.

## Maintaining

Answer issues for two years. Add each follow-up. Say in the file which of the ten problems turned out to be boring.

## Output

```text
[HotOS starter] problems <n>, envelope runs, benchmark one command
[Trace] <licence / not permitted, scheme instead>
[Objections] <n>, named with consent
[Place] <url>, archived <x>
[During review] nothing public under the review name
```

## Reverify each cycle

- Whether artifacts or badges are introduced.
