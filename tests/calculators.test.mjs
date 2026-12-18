import test from 'node:test';
import assert from 'node:assert/strict';
import { bundleValue, compareBundles, extraMaterial, materialCost, failedPrintCost } from '../src/calculators/index.mjs';
const pack = { currency: 'USD', price: 40, spoolCount: 8, gramsPerSpool: 200 };
test('net mass determines bundle unit price, not spool count', () => {
  assert.deepEqual(bundleValue(pack), { currency: 'USD', totalGrams: 1600, totalKg: 1.6, costPerKg: 25 });
  assert.equal(bundleValue({ ...pack, spoolCount: 4, gramsPerSpool: 400 }).costPerKg, 25);
});
test('bundle comparison handles a cheaper pack and a tie', () => {
  assert.equal(compareBundles({ a: pack, b: { ...pack, price: 20, spoolCount: 1, gramsPerSpool: 1000 } }).cheaperByKg, 'b');
  assert.equal(compareBundles({ a: pack, b: pack }).cheaperByKg, null);
});
test('currency mismatch is rejected instead of silently converted', () => {
  assert.throws(() => compareBundles({ a: pack, b: { ...pack, currency: 'EUR' } }), /same currency/);
});
test('extra percentage is added mass, not a failure probability', () => {
  assert.deepEqual(extraMaterial({ modelGrams: 100, extraPercent: 20 }), { extraGrams: 20, totalGrams: 120 });
  assert.deepEqual(materialCost({ currency: 'USD', costPerKg: 25, modelGrams: 100, extraPercent: 20 }), { currency: 'USD', extraGrams: 20, totalGrams: 120, cost: 3 });
});
test('a partial failure is counted once before the successful retry', () => {
  assert.deepEqual(failedPrintCost({ currency: 'USD', costPerKg: 25, failedAttemptsGrams: [10, 30], successfulPrintGrams: 100 }), { currency: 'USD', failedGrams: 40, failedMaterialCost: 1, successfulMaterialCost: 2.5, totalGrams: 140, totalMaterialCost: 3.5 });
});
test('zero use and zero price are valid', () => {
  assert.equal(materialCost({ currency: 'USD', costPerKg: 0, modelGrams: 0, extraPercent: 0 }).cost, 0);
  assert.equal(failedPrintCost({ currency: 'USD', costPerKg: 25, failedAttemptsGrams: [], successfulPrintGrams: 0 }).totalMaterialCost, 0);
});
test('reject negative, nonfinite, string and invalid count inputs', () => {
  for (const price of [-1, NaN, Infinity, '20']) assert.throws(() => bundleValue({ ...pack, price }));
  for (const spoolCount of [0, -1, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]) assert.throws(() => bundleValue({ ...pack, spoolCount }));
  for (const gramsPerSpool of [0, -1, Infinity]) assert.throws(() => bundleValue({ ...pack, gramsPerSpool }));
  assert.throws(() => extraMaterial({ modelGrams: 100, extraPercent: -1 }));
  assert.throws(() => failedPrintCost({ currency: 'USD', costPerKg: 25, failedAttemptsGrams: [-10], successfulPrintGrams: 100 }));
  assert.throws(() => bundleValue({ ...pack, currency: 'usd' }));
});
test('reject calculation overflow and unusable subnormal pack mass', () => {
  assert.throws(() => bundleValue({ ...pack, gramsPerSpool: Number.MAX_VALUE }));
  assert.throws(() => bundleValue({ ...pack, spoolCount: 1, gramsPerSpool: Number.MIN_VALUE }));
  assert.throws(() => extraMaterial({ modelGrams: Number.MAX_VALUE, extraPercent: 200 }));
  assert.throws(() => failedPrintCost({ currency: 'USD', costPerKg: 25, failedAttemptsGrams: [Number.MAX_VALUE, Number.MAX_VALUE], successfulPrintGrams: 0 }));
});
test('doubling used grams doubles material cost without mutating inputs', () => {
  const input = Object.freeze({ currency: 'USD', costPerKg: 22.5, modelGrams: 80, extraPercent: 10 });
  assert.equal(materialCost({ ...input, modelGrams: 160 }).cost, materialCost(input).cost * 2);
});
