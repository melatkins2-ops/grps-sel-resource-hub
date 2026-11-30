# GRPS SEL Resource Hub

Practical social and emotional learning ideas and support for the moments that matter in a scholar's day, for GRPS educators, families and scholars.

**Live site:** https://melatkins2-ops.github.io/grps-sel-resource-hub/

## How the site is organized

- **Home:** three front doors (Educators & staff, Families & caregivers, Scholars) and a "What's happening right now?" picker. Pick a moment to see one thing to try today and the best resources for it.
- **Door pages** (`#/educators`, `#/families`, `#/scholars`): a moment picker written for that audience, plus every resource for that audience with need filters and search. The educator page also links to the MTSS team guide and the leader resources.
- **All resources** (`#/library`): search, filter by need and by who you are. Filters are saved in the link, so a filtered view can be shared.
- **MTSS team guide** (`#/mtss`): six steps from a concern to a support, with a fictional attendance example and notes saved only in the browser.
- **About** (`#/about`).
- A "Need help now?" strip with 988, Network180, Crisis Text Line and OK2SAY appears on every page.

Old links such as `#mtss`, `#finder`, `#families`, `#adult` and `#schoolwide` still open the right page.

## Files

- `index.html`: page shell (header, help strip, footer)
- `assets/site.css`: all styles
- `assets/app.js`: pages, moment pickers, library, MTSS guide
- `data/resources.json`: **the resource list**
- `assets/grps-logo.png`, `assets/sel-logo.png`, `favicon.png`
- `assets/photos/`: door photos from the GRPS photo library
- `archive/`: the previous site (`index-v58.html`) and its catalogs and QA history

## Adding, changing or removing a resource

Edit `data/resources.json`. Each resource looks like this:

```json
{
 "name": "GRPS Grounding Technique Cards",
 "need": ["Manage Emotions"],
 "aud": ["Educator", "Student Support Staff", "Family/Caregiver", "Scholar"],
 "type": "Printable cards",
 "desc": "One plain-language sentence about what it is and why to use it.",
 "url": "https://…",
 "source": "GRPS"
}
```

- `need` options: Build Belonging, Build Relationships, Manage Emotions, Resolve Conflict, Support Behavior, Support Attendance, Teach SEL, Support a Family, Adult SEL, Get Help Now
- `aud` options: Educator, School Leader, Student Support Staff, Family/Caregiver, Scholar
- The moment pickers in `assets/app.js` point to resources by exact `name`. If you rename or remove one, update the matching moment too (the browser console warns if a name is missing).

## Door photos

The three doors use real photos from the GRPS photo library, saved as 1200×600 JPEGs in `assets/photos/` (educators.jpg, families.jpg, scholars.jpg). To swap one, replace the file with a new 1200×600 photo under the same name. To show a color panel instead, set that door to `''` in the `PHOTOS` setting in `assets/app.js`.

## Updating the site

Edit the files on a branch and open a pull request. GitHub Pages publishes `main` automatically, usually within a minute or two of a merge.

## Automated site check

Every pull request and every push to `main` runs **Site check** (`.github/workflows/site-check.yml`). It opens the site in a headless browser at desktop (1366px) and phone (390px) widths and fails if the page throws a JavaScript error, a local file or image is missing, or the page scrolls sideways.

Resource list last reviewed November 2026. Maintained by GRPS Community & Student Affairs.
