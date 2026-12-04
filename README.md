# ParaCL workshop website

Static site for **ParaCL: Prosodic and Paralinguistic Understanding and Generation**. It is plain HTML, CSS, and a small amount of JS, with no build step.

```
index.html            all page content (one page, anchored sections)
assets/css/style.css  styles; light/dark themes are tokens at the top
assets/js/main.js     mobile menu + active-section highlight in the nav
assets/img/           favicon.svg, og.png (social share card), people/ (headshots)
deploy.sh             publishes the site to Vercel (paracl.org)
```

## Hero graphic

The banner graphic is a real measurement of the word "ParaCL", spoken by the macOS `say` voice "Flo (English (US))". The pitch track (F0) and waveform were extracted with Praat via [parselmouth](https://parselmouth.readthedocs.io/). The tone labels are ToBI: H\* on *Pa*, H\* on *L*, then a final L-L% fall.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

The site is hosted on Vercel (team `veridian-8482a4f5`, project `paracl`) at **https://paracl.org/**, with `www.paracl.org` attached to the same project. The domain is registered through Vercel in the same team and auto-renews each December. The source lives in [DavidMChan/paracl](https://github.com/DavidMChan/paracl), which is connected to the Vercel project, so pushing to `main` deploys automatically.

To deploy the working tree by hand, run:

```sh
./deploy.sh
```

`.vercelignore` keeps everything except `index.html` and `assets/` off the site. You need `vercel login` with access to the Veridian team.

The older Cloudflare Pages copy at https://paracl.pages.dev/ is no longer updated.

If the URL ever changes, update `canonical`, `og:url` and `og:image` at the top of `index.html`.

## Common updates

All of these are in `index.html`:

- **Dates.** The Important Dates timeline mirrors the dates on the two OpenReview venues ([direct](https://openreview.net/group?id=aclweb.org/ACL/2027/Workshop/ParaCL), [ARR commitment](https://openreview.net/group?id=aclweb.org/ACL/2027/Workshop/ParaCL_ARR_Commitment)), all AoE. Camera-ready papers are due two weeks before ACL's July 3 proceedings deadline, and pre-recorded videos are due July 3. There is no rebuttal period. Update both places together. Each timeline row also carries a `data-at` UTC timestamp (11:59 PM AoE is 11:59 UTC the next day), which drives the live countdowns in `assets/js/main.js`. Change it whenever you change the displayed date. The exact workshop day (August 18 or 19) still needs filling in, in the hero and the timeline.
- **Submission links.** The two OpenReview buttons are in the `.submit` block at the end of the CFP section.
- **Photos and links.** Each card has a 320×320 headshot in `assets/img/people/<name>.jpg`, and the name links to that person's homepage. To change a photo, replace the file with a square crop.
- **Tentative speaker.** Taehong Cho (listed as tentative in the proposal) is in a commented-out block in the Speakers section. Uncomment it once he is confirmed.
- **Schedule.** Talk slots read "Invited Talks". Add speaker names to each row once the program is set.
