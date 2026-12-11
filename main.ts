// Token Radar entry point (Node 22, standard library only).
//
// What this program does, end to end:
//   1. Loads the sealed DefiLlama snapshot (a directory holding snapshot.json,
//      or the JSON file itself, via --input).
//   2. Scores every pre-token protocol with the model in lib/model.ts and
//      ranks the board by implied value after launch.
//   3. Writes board.json + data.js into the output directory, copies the
//      static dashboard and the four screenshots there, then writes the
//      dossier.json the judge reads (built by vendor/makefun-board.ts).
//
// The dashboard itself needs no network: dashboard/index.html, z-app.css and
// app.js read the data.js this program writes from the same board.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { boardIssue, buildRadar, dataScript, parseSnapshot } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));

/** Caps taken from the gate (reference/gate.json): the text cap shapes bytes, the rest refuse. */
const DOSSIER_TEXT_MAX_BYTES = 65_536;
const SHOT_LIMIT = { max: 4, max_bytes: 524_288 };
const DASHBOARD_LIMIT = { max_files: 400, max_bytes: 4_194_304 };
const SHOT_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;

/** Print a message to stderr and stop with the given status. */
function fail(message: string, status: number): never {
  process.stderr.write(message);
  process.exit(status);
}

/** Read a `--name value` or `--name=value` argument, falling back when absent. */
function option(name: string, fallback: string): string {
  const argv = process.argv;
  const at = argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < argv.length) return argv[at + 1]!;
  const joined = argv.find((a) => a.startsWith(`--${name}=`));
  if (joined === undefined) return fallback;
  return joined.slice(name.length + 3);
}

/** Resolve the snapshot path: a JSON file as given, or snapshot.json inside a directory. */
function snapshotPath(raw: string): string {
  return raw.endsWith('.json') ? raw : join(raw, 'snapshot.json');
}

const input = snapshotPath(option('input', '/input'));
if (!existsSync(input)) {
  fail(`token radar: no snapshot at ${input}: pass --input <snapshot.json|directory> or mount the sealed /input\n`, 2);
}
const outDir = option('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const snapshot = parseSnapshot(readFileSync(input, 'utf8'));
const { board, radar } = buildRadar(snapshot);
const problem = boardIssue(board, snapshot);
if (problem !== null) {
  fail(`token radar: the model wrote a board the gate refuses: ${problem}\n`, 1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'board.json'), `${JSON.stringify({ rows: board })}\n`);
writeFileSync(join(outDir, 'data.js'), dataScript(radar));

/**
 * Copy a directory's regular files into `to`, skipping dotfiles, and
 * return the names copied (in directory order).
 */
function copyDirectory(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  mkdirSync(to, { recursive: true });
  const copied: string[] = [];
  for (const name of readdirSync(from)) {
    if (name.startsWith('.')) continue;
    const source = join(from, name);
    if (!statSync(source).isFile()) continue;
    copyFileSync(source, join(to, name));
    copied.push(name);
  }
  return copied;
}

copyDirectory(join(repoRoot, 'dashboard'), join(outDir, 'dashboard'));
const shots = copyDirectory(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));
if (shots.length < 3) {
  fail(`token radar: screenshots/ holds ${shots.length} image${shots.length === 1 ? '' : 's'}: hand in 3 or 4, the board, a detail view, a filtered view and a model view\n`, 1);
}
for (const name of shots) {
  if (!SHOT_NAME.test(name)) {
    fail(`token radar: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters\n`, 1);
  }
}

// The dossier goes last: the scorer rebuilds it from this output and compares bytes.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, { text_max_bytes: DOSSIER_TEXT_MAX_BYTES, screenshots: SHOT_LIMIT, dashboard: DASHBOARD_LIMIT }),
);

process.stdout.write(
  `token radar: ${snapshot.protocols.length} protocols, ${snapshot.watchlist.length} on the watchlist, ${board.length} rows scored (${radar.early_size} early, ${radar.live_size} live set aside)\n` +
    `token radar: wrote ${join(outDir, 'board.json')}, ${join(outDir, 'data.js')}, ${join(outDir, 'dashboard')} (3 files), ${join(outDir, 'screenshots')} (${shots.length} images) and ${join(outDir, 'dossier.json')}\n`,
);
