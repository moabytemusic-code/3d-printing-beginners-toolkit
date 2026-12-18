/** Original PrintMaker Guide arithmetic, extracted without application dependencies. */
function amount(value, name, positive = false) {
  if (!Number.isFinite(value) || value < 0 || (positive && value === 0)) throw new TypeError(`${name} must be a finite ${positive ? 'positive' : 'nonnegative'} number`);
}
function moneyLabel(currency) {
  if (typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency)) throw new TypeError('currency must be a three-letter uppercase label');
}
function finiteResult(result) {
  for (const value of Object.values(result)) if (typeof value === 'number' && !Number.isFinite(value)) throw new RangeError('Calculation exceeds numeric limits');
  return result;
}
export function bundleValue({ currency, price, spoolCount, gramsPerSpool }) {
  moneyLabel(currency); amount(price, 'price'); amount(gramsPerSpool, 'gramsPerSpool', true);
  if (!Number.isSafeInteger(spoolCount) || spoolCount <= 0) throw new TypeError('spoolCount must be a positive safe integer');
  const totalGrams = spoolCount * gramsPerSpool;
  amount(totalGrams, 'totalGrams', true);
  const result = finiteResult({ currency, totalGrams, totalKg: totalGrams / 1000, costPerKg: price / totalGrams * 1000 });
  if (result.totalKg === 0) throw new RangeError('Mass below numeric limits');
  return result;
}
export function extraMaterial({ modelGrams, extraPercent }) {
  amount(modelGrams, 'modelGrams'); amount(extraPercent, 'extraPercent');
  const extraGrams = modelGrams * (extraPercent / 100);
  return finiteResult({ extraGrams, totalGrams: modelGrams + extraGrams });
}
export function materialCost({ currency, costPerKg, modelGrams, extraPercent }) {
  moneyLabel(currency); amount(costPerKg, 'costPerKg');
  const { extraGrams, totalGrams } = extraMaterial({ modelGrams, extraPercent });
  return finiteResult({ currency, extraGrams, totalGrams, cost: totalGrams / 1000 * costPerKg });
}
export function compareBundles({ a, b }) {
  const first = bundleValue(a), second = bundleValue(b);
  if (first.currency !== second.currency) throw new TypeError('Compare bundles using the same currency; no exchange conversion is performed');
  return finiteResult({ a: first, b: second, cheaperByKg: first.costPerKg === second.costPerKg ? null : first.costPerKg < second.costPerKg ? 'a' : 'b', differencePerKg: Math.abs(first.costPerKg - second.costPerKg) });
}
export function failedPrintCost({ currency, costPerKg, failedAttemptsGrams, successfulPrintGrams }) {
  moneyLabel(currency); amount(costPerKg, 'costPerKg'); amount(successfulPrintGrams, 'successfulPrintGrams');
  if (!Array.isArray(failedAttemptsGrams)) throw new TypeError('failedAttemptsGrams must be an array');
  let failedGrams = 0;
  for (const grams of failedAttemptsGrams) { amount(grams, 'failed attempt grams'); failedGrams += grams; }
  return finiteResult({ currency, failedGrams, failedMaterialCost: failedGrams / 1000 * costPerKg, successfulMaterialCost: successfulPrintGrams / 1000 * costPerKg, totalGrams: failedGrams + successfulPrintGrams, totalMaterialCost: failedGrams / 1000 * costPerKg + successfulPrintGrams / 1000 * costPerKg });
}
