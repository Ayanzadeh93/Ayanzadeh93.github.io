---
name: w4a-submission
description: Use when auditing a Web4All paper before upload. Checks the current W4A template, anonymity, and whether a web-accessibility claim is backed by the criteria or the people it names. Uses study-ethics when people took part.
---

# W4A submission

Use this for the Web4All conference, not for ASSETS and not for CHI. The call is https://www.w4a.info/. Open that year's author kit before counting pages. No page limit is stored here.

## What the paper has to show

Say what on the web changed. If the claim uses WCAG, cite the success criteria that were tested and the version of the guidelines. An automated scan is an audit result. It is not a user study.

If people took part, run `skills/shared/study-ethics/` before upload. Write consent, compensation, and whether ethics review happened. Do not name the institution in a double-blind file.

If the contribution is a general access study rather than the web, ASSETS is the better venue. If it is a broad HCI paper, use CHI.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Template from CHI or CVPR | Format failure | Rebuild from the current W4A kit |
| "WCAG compliant" with no criterion | The claim is not checkable | Name the criteria and the version |
| A scan described as a user study | The method is wrong | Relabel it, or add the study |
| Human study and no ethics statement | Reviewers cannot judge it | Run `study-ethics` |
| Names or a public lab URL in the review PDF | Anonymity failure if the call is double-blind | Strip them. Confirm the call |

## Output

```text
[W4A] ready / blocked
[Template] this year's kit / wrong
[Web change] <one line>
[WCAG] criteria named / not used / slogan only
[Study ethics] not a human study / complete / missing
```

## Reverify each cycle

- https://www.w4a.info/
- Page limit, template, and anonymity.
- Whether a poster track exists.
- The ethics rule, if the year publishes one.
