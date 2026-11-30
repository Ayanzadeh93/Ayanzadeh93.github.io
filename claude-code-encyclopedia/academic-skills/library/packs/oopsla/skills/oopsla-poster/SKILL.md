---
name: oopsla-poster
description: Use when SPLASH offers or assigns a poster for OOPSLA work, or when a student considers the research competition. Confirms that a poster exists and its board before choosing a size. Does not build the talk.
---

# OOPSLA poster

Use this only when a poster session is confirmed. Accepted OOPSLA papers are invited to give a talk. The OOPSLA 2027 call does not mention a poster, so none is assumed here and no board size is stored.

Conference site: https://2027.splashcon.org/

## First question

Ask which of these it is, and get the page:

- A poster beside the talk, offered by the organizers.
- A separate SPLASH track that accepts posters or student work. On 29 November 2026 the 2027 site listed OOPSLA, artifact evaluation, and two co-located conferences, and no poster track.
- A poster at another event. Then use that event's rules.

If none of them has a page, stop. Do not design to a size from another conference.

## When it is confirmed

Read the board size, orientation, how it is fixed, and whether you may leave it up. Then lay it out for a person who stops for one minute:

1. A title that states the result, not the system's name.
2. The program that goes wrong, large, at eye level.
3. The same program fixed, with the idea marked on it.
4. One figure of evidence.
5. A code or DOI to the paper and the artifact, with the address printed under it.

Put rules, proofs, and the full table in the paper. Code at least as large as the body text. Check the contrast in print, and do not carry meaning by colour alone.

## Failures

| Finding | Result | Fix |
|---|---|---|
| A size chosen before the board is known | Does not fit | Wait for the page |
| The paper's sections as the poster's sections | Nobody finishes it | Rebuild around the program |
| A system name as the title | Nobody stops | State the result |
| Unpublished results on it | Unreviewed, and perhaps under review elsewhere | Remove them |

## Output

```text
[OOPSLA poster] confirmed by <page> / not confirmed
[Board] <width by height, orientation, source>
[Title] <result in one line>
[One-minute path] <five items>
[Address] <paper DOI, artifact DOI>
```

## Reverify each cycle

- Whether a poster session exists this year and who may use it.
- The board size and the hanging rules.
