import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadValidators } from '../scripts/schema.mjs';
const validators = await loadValidators();
async function json(file) { return JSON.parse(await readFile(new URL(`../${file}`, import.meta.url), 'utf8')); }
test('compatibility unknown is valid; confirmed without primary evidence is not', async () => {
  const data = await json('data/compatibility.example.json');
  assert.equal(validators['compatibility-evidence'](data), true);
  assert.equal(validators['compatibility-evidence']({ ...data, recordType: 'evidence', status: 'confirmed' }), false);
  assert.equal(validators['compatibility-evidence']({ ...data, status: 'confirmed' }), false);
});
test('evidence URL/date/type must be valid before a factual record can validate', async () => {
  const data = await json('data/compatibility.example.json');
  const evidence = { sourceUrl: 'https://example.com/manual', sourceType: 'manufacturer', checkedOn: '2026-12-18', documentRevision: 'Example only', claim: 'Illustrative schema test; no real hardware claim' };
  const record = { ...data, recordType: 'evidence', status: 'confirmed', evidence: [evidence] };
  assert.equal(validators['compatibility-evidence'](record), true);
  for (const patch of [{ checkedOn: '2026-02-30' }, { sourceUrl: 'not-a-url' }, { sourceType: 'marketplace' }]) assert.equal(validators['compatibility-evidence']({ ...record, evidence: [{ ...evidence, ...patch }] }), false);
});
test('public mapping rejects affiliate activation, destination URLs and invented search volumes', async () => {
  const data = await json('data/keyword-product-map.json');
  assert.equal(validators['keyword-product-map'](data), true);
  for (const mutation of [d => d.affiliateLinksEnabled = true, d => d.newsletterSignupEnabled = true, d => d.mappings[0].searchVolume = 1000, d => d.mappings[0].products[0].affiliateUrl = 'https://example.com/buy', d => d.mappings[0].products[0].affiliateEnabled = true]) {
    const changed = structuredClone(data); mutation(changed); assert.equal(validators['keyword-product-map'](changed), false);
  }
});
test('calculation schemas reject negative mass, unexpected fields and invalid currency labels', async () => {
  const data = await json('examples/material-cost.json');
  for (const patch of [{ modelGrams: -1 }, { currency: 'usd' }, { unexpected: 1 }]) assert.equal(validators['material-cost']({ ...data, input: { ...data.input, ...patch } }), false);
});
