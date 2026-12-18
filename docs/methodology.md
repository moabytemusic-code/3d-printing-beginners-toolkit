# Methodology

## Units and arithmetic

- Net bundle grams = spool count × net grams per spool; exclude the empty spool.
- Price/kg = bundle price ÷ net grams × 1,000.
- Added grams = base slicer grams × added percentage ÷ 100.
- Material cost = total grams ÷ 1,000 × price/kg.
- Failed-attempt cost = sum of consumed failed-attempt grams ÷ 1,000 × price/kg. Add successful-print material once.

A slicer total might already include supports, brim or purge material. Check that before adding anything. An extra percentage is additional mass, not a probability of failure. Failed-attempt examples use hypothetical consumed grams; users should distinguish measured data from estimates. The functions make no moisture diagnosis and do not forecast failures.

Use one uppercase three-letter currency label and one consistent price basis. The label is not checked against an ISO registry; it carries no exchange conversion. Bundle comparisons reject different labels. A cheaper kilogram does not establish enough material of each color or compatibility. Values must be finite and nonnegative, except pack mass and whole-number spool count must be positive. Overflow is rejected. Calculations use JavaScript floating-point numbers; format money only at presentation time and use sensible, realistic input magnitudes.

Examples:

- Eight 200 g spools at 40 units: 1.6 kg and 25/kg.
- One 1,000 g spool at 20 units: 20/kg; five units/kg cheaper, with different color/quantity implications.
- 100 g at 25/kg plus 20% added material: 120 g and 3.00.
- A 40 g failed attempt followed by 100 g success at 25/kg: 1.00 lost material + 2.50 successful material = 3.50.

## Evidence format

The compatibility schema records printer, feeder, spool, claim scope, status and sources. Confirmed or unsupported evidence records need at least one manufacturer URL, a checked date, revision information and claim text. Example records must stay unknown. A validator cannot prove a claim is true, that a URL belongs to the manufacturer, or that the reviewer interpreted it correctly. Human review must verify the source, exact models, units, revision and relevant conditions. No numerical compatibility dataset is shipped in this release.

## Keyword and product research

The JSON mapping associates query themes with useful existing guides and product research categories. Search volume remains null until supported by dated measurements. There is no claim that a repository, a JSON file or a keyword list guarantees ranking or AI citation. Keep the resource useful independently of its links.
