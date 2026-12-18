import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
export async function loadValidators() {
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats(ajv);
  const validators = {};
  for (const name of ['material-cost', 'bundle-comparison', 'failed-print-cost', 'compatibility-evidence', 'keyword-product-map']) {
    validators[name] = ajv.compile(JSON.parse(await readFile(new URL(`../schemas/${name}.schema.json`, import.meta.url), 'utf8')));
  }
  return validators;
}
