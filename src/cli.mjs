import { readFile } from 'node:fs/promises';
import { materialCost, compareBundles, failedPrintCost } from './calculators/index.mjs';
const operations = { 'material-cost': materialCost, 'bundle-comparison': compareBundles, 'failed-print-cost': failedPrintCost };
try {
  const filename = process.argv[2];
  if (!filename) throw new Error('Usage: node src/cli.mjs <scenario.json>');
  const scenario = JSON.parse(await readFile(filename, 'utf8'));
  if (!Object.hasOwn(operations, scenario.kind)) throw new Error('Unsupported scenario kind');
  console.log(JSON.stringify(operations[scenario.kind](scenario.input), null, 2));
} catch (error) { console.error(error.message); process.exitCode = 1; }
