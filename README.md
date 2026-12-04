# Island Hoppers

Our record of visiting every Scottish island. Built with [Astro](https://astro.build) and hosted free on GitHub Pages.

- **Home**: progress tracker by island group, a map with every island pinned (visited ones filled in), and the latest visits.
- **All islands**: the full checklist.
- **Passport**: a stamp for every island, in the order we got them.
- **Island pages**: date, route, weather, his rating, "the best bit, in his words", the journal and a photo gallery.

## Adding a visit

The easy way, in the GitHub website (no software needed):

1. Open `src/content/visits/` and click **Add file → Create new file**.
2. Name it `mull-2027/index.md` (any folder name works; island + year keeps it tidy).
3. Paste this and fill it in:

   ```markdown
   ---
   island: mull
   date: 2027-05-02
   route: CalMac from Oban to Craignure
   weather: Sideways rain, then glorious sun
   rating: 5
   bestBit: "We saw a sea eagle!"
   captions:
     tobermory.jpg: The coloured houses in Tobermory
   ---

   A few paragraphs about the day.
   ```

4. Commit. Then open the new folder, click **Add file → Upload files**, and drag in the photos.
5. The site rebuilds itself in a couple of minutes.

The `island` value must be one of the ids in `src/data/islands.json` (lower case, hyphens, e.g. `great-cumbrae`, `north-uist`, `rum`, `sanday-orkney`). Everything except `island` and `date` is optional.

### Photos

- Drop them straight from your phone into the visit folder, as JPG, PNG or WebP. They're resized and converted automatically when the site builds, so pages stay quick on a ferry signal.
- They appear in filename order. Prefix with `01-`, `02-` to control it.
- The main image (shown at the top of the island page and on the home page under Latest adventures) is the first photo, unless you add `cover: ./favourite.jpg`. It is not repeated in the gallery.
- iPhone HEIC photos need converting to JPG first (on iPhone: Settings → Camera → Formats → Most Compatible).
- Keep each original under about 10 MB.

### On a computer

```bash
npm install
npm run new-visit -- "Mull" 2027-05-02   # creates the folder and a template
npm run dev                              # preview at http://localhost:4321
```

Going back to the same island? Just add another folder (e.g. `mull-2028`). Both visits show on the island's page.

## The home page photo

Put one photo of the two of you in `src/assets/home/` (on GitHub: open that folder, **Add file → Upload files**). It shows at the top of the home page, resized automatically. To swap it, delete the old one and upload the new one.

## The island list

`src/data/islands.json` lists the islands in ten groups with approximate coordinates. Add, remove or move islands there and the tracker, map and checklist update.

## The sample entry

`src/content/visits/great-cumbrae-2026/` is a made-up example with placeholder photos. Delete that folder once your first real visit is in.

## Hosting

The site lives at **https://islandhoppers.co.uk**. `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.

One-off setup in the repository's **Settings → Pages**: set **Source** to **GitHub Actions**, enter `islandhoppers.co.uk` as the custom domain, and tick **Enforce HTTPS** once the certificate is ready.

DNS records at the domain registrar:

| Type  | Host / Name | Value |
|-------|-------------|-------|
| A     | @           | 185.199.108.153 |
| A     | @           | 185.199.109.153 |
| A     | @           | 185.199.110.153 |
| A     | @           | 185.199.111.153 |
| AAAA  | @           | 2606:50c0:8000::153 |
| AAAA  | @           | 2606:50c0:8001::153 |
| AAAA  | @           | 2606:50c0:8002::153 |
| AAAA  | @           | 2606:50c0:8003::153 |
| CNAME | www         | YOUR-GITHUB-USERNAME.github.io |

Remove any parking-page A or CNAME records the registrar added for `@` and `www`.
