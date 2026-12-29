# Bearing Interval Press

![Original Bearing Interval cover plate](site/art/plate.svg)

**A fictional studio of abstract print marks and the spaces between them.** This independent editorial template includes an interactive geometric pair-spacing bench. Every measurement derives from the seven authored row intervals of each chosen mark, not a decorative animation, font render heuristic or static example. No external fonts, copied template sources or commercial foundry identity are used.

## Contents

- [Live site](https://brajesh31-dev.github.io/bearing-interval-press/)
- [Mark archive](site/archive.html)
- [Spacing bench](site/lab.html)
- [Exact model](docs/MODEL.md)
- [Original design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md)

## The instrument

Choose a left and right mark from Crown, Fork, Gate and Step. Each is a distinct original stepped abstract silhouette, with seven horizontal intervals measured in abstract units. The left origin stays fixed; the right origin receives an integer offset from three to twelve. Set a target gap from zero to four. The draft receipt calculates the least offset within the allowed range that satisfies every row. Use draft minimum changes the draft offset; Apply commits the new pair to the drawn plate and numeric receipts. Undo restores applied values. The row inspector independently selects one row and retains that selection on Undo.

| Pair / offset / target | Min clearance | Overlap | Meets target | Minimum |
|---|---:|---:|---:|---:|
| Crown / Gate / 6 / 1 | 1 | 0 | 7 | 6 |
| Crown / Gate / 3 / 1 | −2 | 5 | 1 | 6 |
| Crown / Gate / 9 / 4 | 4 | 0 | 7 | 9 |
| Fork / Step / 3 / 2 | −1 | 2 | 1 | 6 |

At Crown/Gate offset three, the second and third rows overlap by two units each and the fourth by one. Rectangles at these intersections are marked rust. The receipt includes left and right exact half-open coordinates: the second row is [0,6) and [4,9), distance −2, overlap 2. The minimum for a target of four is nine. Apply that recommendation to eliminate overlap and meet all seven rows.

## Mathematical approach

A row's signed clearance is shifted right start less left end. Intersection width is max(0, min(left end, right end) minus max(left start, right start)). Since abstract row height is one, the sum of intersection widths is the overlap area. The minimum feasible integer origin for target t is max(3, every left end − unshifted right start + t). Every possible authored pair has a feasible offset within twelve. The SVG draws actual interval positions using a fixed horizontal scale; its vertical visual gutters separate rows but do not change the mathematical unit height.

```mermaid
flowchart TD
 A[Independent left and right selections] --> B[Draft offset and target]
 B --> C[Bounded normalization]
 C --> D[Exact row distances]
 D --> E[Minimum feasible offset]
 D --> F[Actual intersections]
 B --> G[Apply and undo history]
 G --> H[Applied SVG and data receipts]
 F --> H
 E --> I[Use suggested draft offset]
```

## Local workflow

Serve the site directory using a local HTTP server. The runtime is dependency-free, needs no account or third-party requests, and has no persistence. Use Node 24 for the model tests.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

The independent occupancy oracle covers all 800 supported settings with 5,600 row comparisons, and scans each of the ten candidate offsets to determine the true first compliant one. Browser verification uses four viewport widths and reduced/standard motion conditions. Pinned Pages and CodeQL workflows must report success before hosted completion is asserted.

## Scope and reuse

The marks are not real fonts, commercial brands or a kerning engine for actual typography. The signed distances describe this simplified ordered pair geometry only; the geometric recommendation is not a judgment of visual balance. The editorial hierarchy is broadly informed by a public marketplace listing, but independently implemented. No licensed asset, template copy, account service, sale or actual print-production guidance is present. No license grant or package/release publication is asserted.

## Verified live checkpoint — 2026-12-29

Source commit [3241d30](https://github.com/brajesh31-dev/bearing-interval-press/commit/3241d30b5f4224091cf7b2e6a6a0cee2c83e6295) matched all 32 frozen files (45,827 bytes). [Pages verify and deploy](https://github.com/brajesh31-dev/bearing-interval-press/actions/runs/52580358044) and [CodeQL](https://github.com/brajesh31-dev/bearing-interval-press/actions/runs/52580357963) both succeeded. Hosted Node passed six tests; Chromium passed all eight viewport/motion combinations (1280, 768, 390, 320 px × standard/reduced). CodeQL logs report 4/4 JavaScript files and 2/2 Actions files scanned, with both result uploads successful. Independent verification of the uploaded model additionally covered 800 settings, 5,600 row comparisons, 8,000 potential offsets and a 32-entry undo bound.

Directly on the deployed site, the opening Crown/Gate receipt was min 1, overlap 0, 7/7 rows; offset 3 gave min −2, overlap 5, 1/7, and SVG overlap widths 44/44/22 at the corresponding rows. Inspection showed row 2 half-open intervals [0,6) and [4,9). Target 4 recommended and applied offset 9, yielding min 4, zero overlap and 7/7. Undo restored the previous proof, and Reset restored the opening pair. Fork/Step at offset 3 and target 2 gave min −1, overlap 2, 1/7 and recommendation 6. All five public canonical pages and custom 404 rendered; original cover loaded; no page-origin console error or tested horizontal overflow. Repository had only `main`, no open pull requests or issues, and zero displayed code, dependency, malware or secret alerts at this checkpoint. These are tested observations, not a guarantee of security or fitness for real font production.
