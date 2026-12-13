// Bannerfall Tactics hand-in: copy game/ and screenshots/ to the output
// directory and write dossier.json with the kit's buildDossier, byte-stable
// across runs and safe as uid 65534 (never removes the output dir itself).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function cleanContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error('missing ' + name + '/ in repository');
  cpSync(src, join(outDir, name), { recursive: true });
}

cleanContents(outDir);
copyTree('game');
copyTree('screenshots');
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('Bannerfall Tactics: wrote game/, screenshots/ and dossier.json to ' + outDir);
