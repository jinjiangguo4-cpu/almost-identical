// Almost Identical — hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the kit's unchanged vendor library, exactly as
// the grader will rebuild it. Deterministic: two runs, same bytes.

import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });

for (const part of ['game', 'screenshots']) {
  const src = join(here, part);
  if (!existsSync(src)) {
    throw new Error('missing ' + part + '/ beside main.ts');
  }
  cpSync(src, join(outDir, part), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('Almost Identical hand-in ready in ' + outDir);
console.log('dossier.json written: ' + dossier.length + ' bytes');
