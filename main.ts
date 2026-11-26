// Aldermere National Statistics — the entry program (Node 22, standard
// library only). The site lives in app/ beside this file: plain static files
// a browser opens at app/index.html (ES modules, CSS, no build step), with
// all of its content in its own files and nothing loaded over the network.
// This program hands it in: it copies app/ and screenshots/ to /output and
// writes /output/dossier.json, the summary the judge reads (the screenshots,
// the first load's files and bytes, and the source), using the vendored
// make.fun library. Leave vendor/makefun-frontend.ts as it is: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Preflight: refuse to hand in a broken entry instead of copying it quietly.
// The site must have its entry page, and every screenshot must be a real
// render within the scorer's 256 KiB cap — a missing or oversized shot
// would fail the grade, so stop here with a clear message.
const entryPage = join(here, 'app', 'index.html');
if (!existsSync(entryPage)) throw new Error(`missing site entry page: ${entryPage}`);
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort() : [];
if (shots.length === 0) throw new Error('no screenshots in screenshots/: the entry needs 3 or 4 real renders');
for (const shot of shots) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > 262144) throw new Error(`screenshot over the 256 KiB cap: ${shot} (${size} bytes)`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`handed in: app/ + ${shots.length} screenshot(s) (${shots.join(', ')}) -> ${out}`);
