import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// 1. Validate JavaScript syntax
execFileSync(process.execPath, ['--check', path.join(root, 'script.js')], { stdio: 'inherit' });

// 2. Verify all local asset references exist on disk
const assetAttrs = [...html.matchAll(/(?:src|href|data-lightbox-img)="([^"]+)"/g)].map(m => m[1]);
const localAssets = assetAttrs.filter(ref =>
  ref &&
  !ref.startsWith('http://') &&
  !ref.startsWith('https://') &&
  !ref.startsWith('mailto:') &&
  !ref.startsWith('tel:') &&
  !ref.startsWith('#')
);

assert.ok(localAssets.length > 0, 'Expected local asset references in index.html');
for (const relPath of localAssets) {
  const cleanRel = relPath.split('?')[0].split('#')[0];
  const fullPath = path.join(root, cleanRel);
  assert.ok(fs.existsSync(fullPath), `Missing referenced asset: ${relPath}`);
}

// 3. Ensure all element IDs are unique and every internal anchor resolves
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const seenIds = new Set();
for (const id of ids) {
  assert.ok(!seenIds.has(id), `Duplicate element id found: #${id}`);
  seenIds.add(id);
}

const anchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map(m => m[1]);
for (const targetId of anchors) {
  assert.ok(seenIds.has(targetId), `Broken internal anchor link: #${targetId}`);
}

// 4. Verify credential filter label matches actual .cert-card count
const certCardCount = (html.match(/class="cert-card"/g) || []).length;
assert.ok(certCardCount > 0, 'Expected .cert-card entries');
assert.ok(
  html.includes(`All Credentials (${certCardCount})`),
  `Expected "All Credentials (${certCardCount})" in index.html`
);

console.log(`Verified ${localAssets.length} local assets, ${seenIds.size} unique IDs, ${anchors.length} anchors, and ${certCardCount} credential cards.`);
