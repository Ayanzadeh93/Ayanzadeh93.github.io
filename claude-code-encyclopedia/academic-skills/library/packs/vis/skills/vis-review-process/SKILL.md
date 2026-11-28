---
name: vis-review-process
description: Use when reading IEEE VIS reviews before any rewrite. Separates a challenge to the encoding from a request for a different visual system. Does not draft the response.
---

# IEEE VIS review process

Use this when the reviews arrive. No rebuttal format is stored. The 2026 guidelines page does not describe one. Open the decision mail and https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines before you write. If there is no response, stop.

## How to read a review

Mark each comment as:

- Factual. They misread the task or the figure.
- Missing evidence. The claim needs a person, a comparison encoding, or a failure case you do not have.
- Clarity. They could not see the encoding.
- Preference. They wanted a different technique.

A request to run a 20-person study you do not have is missing evidence. It is not something you invent in the response. If the paper already said nobody tried the encoding, point at that sentence.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| A new user study promised for a response window | The study will not be real | Say what you already have |
| Ignoring a reviewer who could not find the encoding | The paper failed its first job | Point at the figure, and move it if they are right |
| Treating "I wanted another system" as a required experiment | The response answers the wrong paper | One sentence |
| Adding names or a public URL in a double-blind response | Anonymity break | Keep the mode you submitted |

## Output

```text
[VIS reviews] <count>
[Response phase] yes/no/not checked
[Encoding challenges] <ids>
[Missing evidence] <ids>
[Next] vis-author-response or stop
```

## Reverify each cycle

- Whether a response or a revision exists.
- Length and whether the PDF may change.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
