---
name: ismb-artifact
description: Use when releasing the software, models or web resource behind an ISMB paper for others to use after review: licence, versioned archive, maintenance. Does not apply for a badge.
---

# ISMB artifact

## No badge process on the pages read

The ISMB/ECCB 2027 pages read on 2026-12-07 describe no separate artifact evaluation or badges. The artifact is nonetheless judged, because the Proceedings rule makes a public, documented repository part of review.

So prepare it for two readers: a reviewer in January who has an hour, and a biologist in August who wants to run it on new data.

## The Tech Track is something else

The call menu lists a Technology Track with its own pages. It is not artifact evaluation; if you want to present a product or platform, read that call and its dates separately.

## From research code to usable tool

| Level | Adds | Worth it when |
|---|---|---|
| Reproduces the paper | Scripts, pinned environment | Always, required |
| Runs on new input | Input validation, clear errors, documented formats | You claim practical use |
| Installable | Package manager or container recipe | Others will build on it |
| Service | Web interface, hosting plan | Users cannot run code |

Choose the level that your abstract promises. Do not promise a web server nobody will pay to keep running.

## Archive a version

A hosting site can disappear or be rewritten. Deposit the tagged release in an archival service that issues a persistent identifier, and cite that identifier in the camera-ready next to the repository address.

## Licence

```text
Open and permissive    MIT, BSD, Apache 2.0: easiest reuse
Copyleft               GPL family: derived code stays open
Research only          limits use; say so plainly and expect friction
No licence file        others have no clear right to use it at all
```

Check the licences of everything you bundle: reference databases and pretrained weights often carry terms stricter than your code's.

## Maintenance statement

Say who answers issues and for how long you expect to. A short honest line such as "maintained during the project, until 2029" (illustration) is better than silence.

## Between acceptance and July

- Fix what reviewers hit while installing.
- Tag a release matching the final article.
- Add the DOI of the article once assigned.
- Put a QR code to the repository on slides and poster.

## Output

```text
[Level] reproduce / new input / installable / service
[Archive id] <x> or pending
[Licence] <x>, bundled terms checked yes/no
[Maintainer] <name>, until <date>
```

## Reverify each cycle

- Whether ISCB or the journal has added artifact or archiving requirements.
