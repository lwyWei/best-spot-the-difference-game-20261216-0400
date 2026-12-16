// Twin Postcards — spot the difference game hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output (MAKEFUN_OUTPUT_DIR
// outside the grader) and writes /output/dossier.json with the kit's buildDossier.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's caps for this bounty: dossier text, screenshot count/size, game tree size.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  // Dossier bytes are deterministic: same game/ + screenshots/ in, same file out.
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps), { mode: 0o644 });
  console.log('Twin Postcards dossier.json written to', outDir);
} catch (err) {
  console.error('buildDossier refused this entry:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
