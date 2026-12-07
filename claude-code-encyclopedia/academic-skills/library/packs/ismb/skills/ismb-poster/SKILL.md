---
name: ismb-poster
description: Use when preparing an ISMB/ECCB 2027 poster: abstract route, display size, session hours, PDF and short video uploads to the virtual platform. Does not print.
---

# ISMB poster

## Getting a poster

Posters come from the abstract call: a 250 word text abstract, reviewed for "poster only", or as the fallback of "talk or poster". Abstracts are due 8 April and notifications go out 4 May. Late-breaking posters open 12 April, close 6 May, with notification 25 May. The abstract must not include your title, position or affiliation in its text. One presenter may give no more than one talk or poster on the same topic, and showing work as both needs two submissions with two different presenters.

Call: https://www.iscb.org/ismbeccb2027/call-for-submissions/abstracts

## Size and hours

The abstracts page recommends no more than 33 by 46 inches (84 cm wide by 118 cm high); the FAQ says posters cannot exceed A0 with the same figures. Take it as a hard portrait maximum. Poster hours are 10:00 to 11:00 and 16:00 to 17:00 on 19 to 22 July; Student Council Symposium posters are on 18 July. No onsite printing is available, though the FAQ lists print shops in Copenhagen.

## Digital files

Because this meeting has virtual access, the presenter page says poster presenters at such conferences, in person included, upload a PDF of the poster (no larger than 100 MB) and an MP4 recording of at most five minutes, and that failing to upload a digital version revokes the in-person acceptance. Watch for the instruction email and upload before 8 July. A talk video cannot be reused as the poster video.

Presenter registration and the participation form are due 10 June.

## Layout for a portrait A0

| Band | Content |
|---|---|
| Top | Title, authors, the finding in one sentence |
| Upper | Biological question with a drawing |
| Middle | Method as a three step figure |
| Lower | One benchmark and one biological result |
| Foot | Limits, repository QR code, contact |

Body text readable from one and a half metres. Under 400 words of prose is a good target of my own choosing.

## Check the upload

```bash
F=poster.pdf
command -v pdfinfo >/dev/null || { echo "STOP: pdfinfo missing"; exit 1; }
pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F"; exit 1; }
pdfinfo "$F" | awk '/^Page size/{w=$3*2.54/72; h=$5*2.54/72; printf "%.1f x %.1f cm\n",w,h; if(w>84.2||h>119) print "LOOK: larger than the stated board maximum"}'
[ "$(wc -c < "$F")" -le 100000000 ] || echo "OVER 100 MB"
```

ISO A0 is 84.1 by 118.9 cm, a little taller than the 118 cm quoted; trim to 118 if in doubt.

## Output

```text
[Poster] <w x h cm> portrait
[Uploads] PDF <MB>, mp4 <minutes>, by 8 July
[Session] <day, hour>
[Printed] where, when
```

## Reverify each cycle

- Size, hours, upload requirement, dates.
