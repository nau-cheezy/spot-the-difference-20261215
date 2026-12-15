// Miso Saw It Change — entry packager.
//
// The game itself is one static page under game/; no server ever runs
// it. This script assembles the hand-in folder instead: it copies the
// page and its four screenshots to the output directory, then asks the
// vendored dossier builder to describe that folder as one JSON file.
// Node 22 standard library only, and deterministic — two runs over the
// same commit produce identical bytes, which is how the entry was
// checked before submission.
//
// Local run:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's ceilings, restated once so an edit cannot quietly raise
// a cap: at most four screenshots of 256 KiB each, a bounded game
// tree, and the text budget that shapes the dossier.
const ceilings: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function requireFile(relative: string): string {
  const absolute = path.join(repoRoot, relative);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Miso packager: missing ${relative}`);
  }
  return absolute;
}

function copyTree(relative: string): void {
  const from = requireFile(relative);
  const to = path.join(destination, relative);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

function checkScreenshots(): void {
  const folder = path.join(repoRoot, 'screenshots');
  if (!fs.existsSync(folder)) return;
  const shots = fs
    .readdirSync(folder)
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (shots.length > ceilings.screenshots.max) {
    throw new Error(
      `Miso packager: ${shots.length} screenshots, cap is ${ceilings.screenshots.max}`,
    );
  }
  for (const shot of shots) {
    const size = fs.statSync(path.join(folder, shot)).size;
    if (size > ceilings.screenshots.max_bytes) {
      throw new Error(`Miso packager: ${shot} is ${size} bytes, over the cap`);
    }
  }
}

requireFile(path.join('game', 'index.html'));
checkScreenshots();
fs.mkdirSync(destination, { recursive: true });
copyTree('game');
if (fs.existsSync(path.join(repoRoot, 'screenshots'))) {
  copyTree('screenshots');
}

try {
  const dossier = buildDossier(destination, ceilings);
  fs.writeFileSync(path.join(destination, 'dossier.json'), dossier);
  console.log(`Miso Saw It Change: dossier.json written (${dossier.length} bytes).`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`Miso packager: dossier builder refused this entry: ${error.message}`);
  process.exitCode = 1;
}
