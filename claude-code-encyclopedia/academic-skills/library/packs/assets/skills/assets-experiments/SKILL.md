---
name: assets-experiments
description: Use when choosing ASSETS evidence for one access claim. Covers who took part, which assistive technology and version, the task, and what failed. Does not treat an automated scan as a user study.
---

# ASSETS experiments

Use this to decide what evidence goes in the paper. Consent and pay belong to `study-ethics`. Extra figures belong to `assets-supplementary`.

## The evidence the claim needs

1. Who took part, in the same terms as the claim. If they did not, say the users were imagined.
2. The assistive technology, including the version and the settings that mattered. "A screen reader" is not a method.
3. The task, timed or counted the way you will report it.
4. What failed, including a failure the authors would rather hide.
5. An automated audit only if the claim is about the audit. A WCAG scan is not a study with people.

Do not invent quotes, counts, or a completion rate. A number needs a session behind it.

A technical contribution still needs a person using it, or an explicit statement that no one has used it yet.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The claim says "blind users" and the study used sighted people wearing a blindfold | The evidence does not match | Relabel the claim or redo the study. A blindfold is not blindness |
| Assistive technology unnamed | The result cannot be compared | Name the product and the version |
| Only a scanner or a model score | There is no access finding | Add a person, or narrow the claim to the tool |
| No failure case | The paper reads as a demo | Include the case you already saw |
| Counts that are not in the notes | Fabricated evidence | Delete them |

## Output

```text
[ASSETS evidence] sufficient / missing
[Who] <group and count, or imagined>
[Technology] <name and version or missing>
[Task] <one line>
[Failure] <one line or missing>
[Scan presented as a user study] yes/no
```

## Reverify each cycle

- What the current call says a technical paper must include.
- The assistive technology's own version string. Do not guess it.
- `study-ethics` if a person took part.
