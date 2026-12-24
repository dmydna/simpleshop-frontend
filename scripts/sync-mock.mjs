import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ENABLED = process.env.ENABLE_MOCK_API === 'true';
const ROOT = process.cwd();
const CACHE_ROOT = path.join(ROOT, '.cache');
const CACHE_DIR = path.join(CACHE_ROOT, 'mock-api');
const BACKUPS_DIR = path.join(CACHE_DIR, 'backups');
const TMP_TAR = path.join(CACHE_DIR, 'repo.tar.gz');
const EXTRACT_DIR = path.join(CACHE_DIR, 'extracted');
const MAIN_OUT = path.join(CACHE_DIR, 'main.mock.jsx');
const MANIFEST_PATH = path.join(CACHE_DIR, 'manifest.json');

const OWNER = process.env.MOCK_REPO_OWNER ?? 'dmydna';
const REPO = process.env.MOCK_REPO_NAME ?? 'simpleshop-mock-api';
const REF = process.env.MOCK_REPO_REF ?? 'main';

function walkFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, base));
    } else if (entry.isFile()) {
      out.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
  return out;
}

function pruneEmptyDirs(dir, stopAt) {
  let current = dir;
  while (current.startsWith(stopAt + path.sep)) {
    if (!fs.existsSync(current) || fs.readdirSync(current).length > 0) break;
    fs.rmdirSync(current);
    current = path.dirname(current);
  }
}

function restoreArea(areaName, targetRoot, areaManifest, skipFiles = new Set()) {
  if (!areaManifest) return;

  for (const rel of areaManifest.replaced ?? []) {
    if (skipFiles.has(rel)) continue;
    const backupFile = path.join(BACKUPS_DIR, areaName, rel);
    const destFile = path.join(targetRoot, rel);
    if (fs.existsSync(backupFile)) {
      fs.mkdirSync(path.dirname(destFile), { recursive: true });
      fs.copyFileSync(backupFile, destFile);
    }
  }

  for (const rel of areaManifest.added ?? []) {
    if (skipFiles.has(rel)) continue;
    const destFile = path.join(targetRoot, rel);
    fs.rmSync(destFile, { force: true });
    pruneEmptyDirs(path.dirname(destFile), targetRoot);
  }
}

function restoreFromManifest(skipSrcMain = false) {
  if (!fs.existsSync(MANIFEST_PATH)) return;
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

  restoreArea('public', path.join(ROOT, 'public'), manifest.public);
  restoreArea(
    'src',
    path.join(ROOT, 'src'),
    manifest.src,
    skipSrcMain ? new Set(['main.jsx']) : new Set()
  );
}

function syncTree(areaName, sourceDir, targetRoot, options = {}) {
  const { excludeFiles = new Set(), deferReplaceFiles = new Set() } = options;
  const ledger = { added: [], replaced: [] };

  if (!fs.existsSync(sourceDir)) return ledger;
  fs.mkdirSync(targetRoot, { recursive: true });

  for (const rel of walkFiles(sourceDir)) {
    if (excludeFiles.has(rel)) continue;

    const srcFile = path.join(sourceDir, rel);
    const destFile = path.join(targetRoot, rel);
    const existed = fs.existsSync(destFile);

    if (existed && !deferReplaceFiles.has(rel)) {
      const backupFile = path.join(BACKUPS_DIR, areaName, rel);
      fs.mkdirSync(path.dirname(backupFile), { recursive: true });
      fs.copyFileSync(destFile, backupFile);
      ledger.replaced.push(rel);
    } else if (!existed) {
      ledger.added.push(rel);
    }

    fs.mkdirSync(path.dirname(destFile), { recursive: true });
    fs.copyFileSync(srcFile, destFile);
  }

  return ledger;
}

if (!ENABLED) {
  // Dejamos main.jsx a cargo de prepare-mock.mjs para no pisar su respaldo/restauración
  restoreFromManifest(true);
  fs.rmSync(CACHE_DIR, { recursive: true, force: true });
  if (fs.existsSync(CACHE_ROOT) && fs.readdirSync(CACHE_ROOT).length === 0) {
    fs.rmSync(CACHE_ROOT, { recursive: true, force: true });
  }
  console.log('[sync-mock] ENABLE_MOCK_API != true, public/ y src/ restaurados desde manifest.');
  process.exit(0);
}

// Si ya había un sync previo, restauramos primero para no contaminar backups con mocks viejos
restoreFromManifest(false);
fs.rmSync(BACKUPS_DIR, { recursive: true, force: true });
fs.mkdirSync(EXTRACT_DIR, { recursive: true });

const url = `https://codeload.github.com/${OWNER}/${REPO}/tar.gz/${REF}`;
const headers = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

console.log(`[sync-mock] Descargando ${OWNER}/${REPO}@${REF}...`);
const res = await fetch(url, { headers });
if (!res.ok) {
  throw new Error(`Error descargando mock-api (${res.status}): ${url}`);
}

fs.writeFileSync(TMP_TAR, Buffer.from(await res.arrayBuffer()));
execFileSync('tar', ['-xzf', TMP_TAR, '-C', EXTRACT_DIR, '--strip-components=1'], {
  stdio: 'inherit',
});

const remotePublic = path.join(EXTRACT_DIR, 'public');
const remoteSrc = path.join(EXTRACT_DIR, 'src');
const remoteMockMain = path.join(remoteSrc, 'main.jsx');

if (!fs.existsSync(remoteMockMain)) {
  throw new Error('No se encontró src/main.jsx en el repo mock-api.');
}

// Guardamos main.mock.jsx para prepare-mock.mjs
fs.copyFileSync(remoteMockMain, MAIN_OUT);

// 1) public/ completo (archivos y carpetas)
const publicLedger = syncTree('public', remotePublic, path.join(ROOT, 'public'));

// 2) src/ completo (incluyendo mocks/, setupTests.js, etc.), dejando main.jsx para prepare-mock.mjs
const srcLedger = syncTree('src', remoteSrc, path.join(ROOT, 'src'), {
  excludeFiles: new Set(['main.jsx']),
});

const localMainExists = fs.existsSync(path.join(ROOT, 'src', 'main.jsx'));
if (localMainExists) {
  srcLedger.replaced.push('main.jsx');
} else {
  srcLedger.added.push('main.jsx');
}

fs.writeFileSync(
  MANIFEST_PATH,
  JSON.stringify({ public: publicLedger, src: srcLedger }, null, 2)
);

fs.rmSync(EXTRACT_DIR, { recursive: true, force: true });
fs.rmSync(TMP_TAR, { force: true });

console.log(
  `[sync-mock] public (+${publicLedger.added.length} / ~${publicLedger.replaced.length}), ` +
    `src (+${srcLedger.added.length} / ~${srcLedger.replaced.length})`
);
