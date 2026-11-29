---
name: rss-review-process
description: Use when reading RSS reviews before any rewrite. Separates a challenge to the claim from a request for a different paper. Does not draft the response.
---

# RSS review process

Use this when the reviews arrive. Do not write the response here.

No rebuttal length is stored. Do not import a CVPR one-page PDF. Open the current RSS instructions. If there is no response, stop.

## How to read a review

Mark each comment as:

- Factual. They misread the claim or the platform.
- A real challenge. They named an observation that would falsify the claim, and you did not run it.
- Clarity.
- Preference. They wanted a systems paper or a different robot.

A challenge you cannot answer with a log does not get a promised experiment unless you have already run it.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Promising a new robot study inside a short response window | The study will not be real | Say what you ran |
| Treating "I wanted IROS" as a required rewrite | The response answers the wrong paper | One sentence, then stop |
| Missing the review that actually falsifies the claim | The decision follows that review | Answer it first |
| A public URL added to an anonymous response | Identity leak | Keep the response as anonymous as the paper |

## Output

```text
[RSS reviews] <count>
[Response phase] yes/no/not checked
[Claim challenges] <ids>
[Preferences] <ids>
[Next] rss-author-response or stop
```

## Reverify each cycle

- Whether a response exists, the length, and the timezone.
- https://roboticsconference.org/information/authorinfo
