// Usage: npm run new-visit -- "Isle of Mull" [YYYY-MM-DD]
// Creates src/content/visits/<island>-<year>/index.md ready to fill in.
import fs from 'node:fs';
import path from 'node:path';

const islands = JSON.parse(fs.readFileSync('src/data/islands.json', 'utf8'));
const [query, dateArg] = process.argv.slice(2);
const norm = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^(isle of|island of)\s+/, '').trim();

if (!query) {
  console.log('Usage: npm run new-visit -- "Island name" [YYYY-MM-DD]\n\nIslands:');
  for (const i of islands) console.log(`  ${i.name.padEnd(24)} (${i.group})`);
  process.exit(1);
}
const q = norm(query);
const matches = islands.filter((i) => i.id === q || norm(i.name) === q);
const fuzzy = matches.length ? matches : islands.filter((i) => norm(i.name).includes(q) || i.id.includes(q));
if (fuzzy.length !== 1) {
  console.error(fuzzy.length ? `"${query}" matches several islands: ${fuzzy.map((i) => i.name).join(', ')}` : `No island called "${query}". Run without a name to see the list.`);
  process.exit(1);
}
const island = fuzzy[0];
const date = dateArg ?? new Date().toISOString().slice(0, 10);
let folder = `${island.id}-${date.slice(0, 4)}`;
let n = 2;
while (fs.existsSync(path.join('src/content/visits', folder))) folder = `${island.id}-${date.slice(0, 4)}-${n++}`;
const dir = path.join('src/content/visits', folder);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.md'), `---
island: ${island.id}
date: ${date}
route: ""        # e.g. CalMac from Oban to Craignure
weather: ""      # e.g. Sideways rain, then glorious sun
rating: 5        # his score out of 5
bestBit: ""      # the best bit, in his own words
# cover: ./my-favourite.jpg   # optional; otherwise the first photo is used
# captions:
#   photo-file-name.jpg: A caption for that photo
---

Write the journal here. A few short paragraphs is perfect.
`);
console.log(`Created ${dir}/index.md for ${island.name}.\nNow drop your photos into ${dir}/ and fill in the journal.`);
