# 3D Printing Beginners Toolkit

Transparent filament calculations, JSON evidence formats and printable planning tools from [PrintMaker Guide](https://printmaker.aisimplesystem.com/), published by AI Simple Systems.

Compare **net filament weight**, estimate material cost, record failed attempts and keep compatibility questions tied to evidence. No account, merchant API, analytics, affiliate purchase link or newsletter signup is included.

## Start in two minutes

Use Node.js 22 or later. Runtime calculators have no dependencies. Development checks use pinned dependencies in package-lock.json.

```sh
npm ci --ignore-scripts
npm run check
npm run example
node src/cli.mjs examples/bundle-comparison.json
node src/cli.mjs examples/failed-print-cost.json
```

The material example returns 120 g and USD 3.00 from hypothetical inputs of 100 g, a 20% added-material allowance and USD 25/kg. The allowance increases mass; it is not a failure probability. Prices are examples, not offers.

Use the functions directly:

```js
import { materialCost, bundleValue, compareBundles, extraMaterial, failedPrintCost }
  from './src/calculators/index.mjs';

materialCost({ currency: 'USD', costPerKg: 25, modelGrams: 100, extraPercent: 20 });
// { currency: 'USD', extraGrams: 20, totalGrams: 120, cost: 3 }

bundleValue({ currency: 'USD', price: 40, spoolCount: 8, gramsPerSpool: 200 });
// { currency: 'USD', totalGrams: 1600, totalKg: 1.6, costPerKg: 25 }
```

## Resources

| Resource | Purpose |
| --- | --- |
| [Calculators](src/calculators/index.mjs) | Price/kg, multi-spool comparisons, extra material and observed failed-attempt costs |
| [JSON examples](examples/material-cost.json) | Explicit inputs, assumptions and expected outputs |
| [Material-cost schema](schemas/material-cost.schema.json) | Validate a material-cost scenario with expected output |
| [Bundle schema](schemas/bundle-comparison.schema.json) | Validate two bundle inputs and comparison output |
| [Failed-print schema](schemas/failed-print-cost.schema.json) | Validate failed-attempt and successful-print masses |
| [Compatibility schema](schemas/compatibility-evidence.schema.json) | Record exact identities, claim scope, evidence and unknowns |
| [Illustrative compatibility record](data/compatibility.example.json) | A schema example, **not** a real printer/spool compatibility claim |
| [Keyword/product mapping](data/keyword-product-map.json) | Candidate query themes and research targets, with activation disabled |
| [Keyword CSV](docs/keyword-map.csv) | Proposed themes, intent and relevant live educational URLs |
| [Project plan](templates/project-plan.md) | Printable setup, mass and result worksheet |
| [Storage record](templates/filament-storage-record.md) | Opening date, source instructions and unresolved questions |
| [Failed-print log](templates/failed-print-log.csv) | Blank CSV for measured or estimated wasted grams |
| [Compatibility checklist](templates/compatibility-checklist.md) | Keep printer, material, plate, spool and feeder checks separate |

## What the checks cover

`npm run check` runs calculation and invalid-input tests, compiles the five JSON schemas, checks example outputs against actual calculations, validates the two data files and checks relative Markdown file links. It does not verify external URL availability, manufacturer claims, real hardware fit, GitHub discovery or search rankings. Schema validation is a structural check; evidence still needs human review.

The CLI runs calculator input checks. For schema validation, use the exported development helper in [scripts/schema.mjs](scripts/schema.mjs) or any Draft 2020-12 validator with URI/date formats enabled. `npm run validate` validates the checked-in examples and data, not arbitrary files passed to the CLI.

## Related educational guides

- [Filament storage](https://printmaker.aisimplesystem.com/filament-storage)
- [PLA vs PETG](https://printmaker.aisimplesystem.com/pla-vs-petg)
- [Material costs](https://printmaker.aisimplesystem.com/material-cost)
- [Bundle value](https://printmaker.aisimplesystem.com/bundle-value)
- [Compatibility](https://printmaker.aisimplesystem.com/compatibility)
- [Browser calculator](https://printmaker.aisimplesystem.com/calculator) and [project planner](https://printmaker.aisimplesystem.com/project-planner)

## Scope and commercial policy

Material costs exclude electricity, labor, equipment wear, tools and finishing supplies. Use one currency and consistent tax/shipping assumptions. Full precision is retained until you format results; this is not financial accounting software.

Keyword themes have **no validated search-volume data**. Product categories are research tasks, not purchase recommendations. The named PolyBox example is a documentation reference; exact SKU, program and commercial suitability are unresolved. All affiliate URLs are null, affiliate activation is false, and newsletter signup is disabled in the public mapping schema. No tracking credentials or private commercial agreements belong here.

See [methodology](docs/methodology.md), [sources](docs/sources.md), [commercial policy](docs/commercial-policy.md) and [contribution guidelines](CONTRIBUTING.md). Original code and templates are MIT licensed; linked third-party material retains its own rights. Manufacturer references do not imply endorsement. Questions or corrections: info@aisimplesystem.com.
