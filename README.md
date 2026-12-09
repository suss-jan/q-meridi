# Q·Meridi
Global quantum sector intelligence connecting Investor, Technology and Jurisdiction.

**Status:** foundation / fixture-only review. Not a production application, scientific dataset or investment recommendation. No live data or external deployment.

## Local development
Use Node.js 22 LTS (22.16+). From this directory:
```sh
npm install
npm run dev
npm test
npm run check
npm run build
npm run preview
```
The initial dependency ranges must be resolved and the generated package-lock.json committed after a successful install; then use npm ci. This foundation was not dependency-installed or browser-tested. The build command creates a local synthetic-data review artifact only. Production release is blocked until verified data and publication controls are implemented.

## Structure
- src/config: central brand and navigation.
- src/domain: typed records and validation.
- src/data: synthetic fixtures, replace via typed repository.
- src/components: reusable shared-state React dashboard.
- src/layouts, src/pages: Astro shell and static routes.
- src/styles: design tokens and responsive layout.
- docs: product, layout, engineering and handoff standards.
- tests: deterministic data rules.

Read [product scope](docs/PRODUCT.md), [layout standards](docs/DESIGN_SYSTEM.md), [engineering standards](docs/ENGINEERING.md) and [handoff protocol](docs/HANDOFF.md) before extending the project. The original Q·Meridi handoff v1.2 remains the detailed acceptance reference; this repository captures the initial implementation baseline, not a replacement for that handoff. Grok may work offline and export a versioned ZIP; import via review branch. Do not commit secrets or unlicensed data. Public visibility is not an open-source licence.
