import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { loadValidators } from './schema.mjs';
import { materialCost, compareBundles, failedPrintCost } from '../src/calculators/index.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const validators = await loadValidators();
const operations = { 'material-cost': materialCost, 'bundle-comparison': compareBundles, 'failed-print-cost': failedPrintCost };
for (const filename of await readdir(path.join(root, 'examples'))) {
  const data = JSON.parse(await readFile(path.join(root, 'examples', filename), 'utf8'));
  const validate = validators[data.kind];
  assert(validate?.(data), JSON.stringify(validate?.errors));
  assert.deepEqual(operations[data.kind](data.input), data.expected, filename);
  console.log(`Schema and expected arithmetic: ${filename}`);
}
for (const [filename, kind] of [['compatibility.example.json', 'compatibility-evidence'], ['keyword-product-map.json', 'keyword-product-map']]) {
  const data = JSON.parse(await readFile(path.join(root, 'data', filename), 'utf8'));
  assert(validators[kind](data), JSON.stringify(validators[kind].errors));
  console.log(`Data schema: ${filename}`);
}
async function walk(directory) {
  const paths = [];
  for (const item of await readdir(directory, { withFileTypes: true })) {
    if (['.git', 'node_modules'].includes(item.name)) continue;
    const filename = path.join(directory, item.name);
    if (item.isDirectory()) paths.push(...await walk(filename));
    else paths.push(filename);
  }
  return paths;
}
for (const filename of await walk(root)) {
  if (!filename.endsWith('.md')) continue;
  const markdown = await readFile(filename, 'utf8');
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].split('#')[0];
    if (!target || /^(https?:|mailto:)/.test(target)) continue;
    const resolved = path.resolve(path.dirname(filename), target);
    assert(resolved.startsWith(root), `Link escapes repository: ${filename}`);
    await stat(resolved);
  }
}
console.log('Relative Markdown file links: passed (anchors and external URLs are not network checked)');
