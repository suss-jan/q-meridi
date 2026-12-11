# Layout & design standard
## Global shell
Dark terminal identity; no permanent left rail. Wordmark, Monitor / Investor / Technology / Jurisdiction / Library, quick search and data freshness. Optional ticker must be pausable and never overlap. One brand config. Investor green, Technology cyan, Jurisdiction violet; use text and shape in addition to colour. Use system sans for readable prose and monospace for numerical values, labels and timestamps.

## Layout variants
1. **Integrated Monitor (proposed default):** three compact metric strips across the top, wide workspace (~70–75%), right inspector (~25–30%, 320–360px). Market watchlist above full-width hardware evidence matrix, then jurisdiction comparison and verified policy timelines; sidebar change feed, runtime estimates, investors/funds. Clicking an entity or event replaces sidebar primary content, not the whole page. Preserve scroll/filter context. Close/Escape restore focus.
2. **Three-pillar Terminal:** equal desktop columns with compact modules; expand or enter full pillar page for dense tables.
3. **Intelligence Workspace:** change feed first, filters and before/after inspector with source/related records; supporting charts and tables below.

## Tokens
Canonical values in src/styles/global.css: canvas #090e14, panel #101820, surface #15212b, border #293944, text #dbe5ed, muted #9bafbe, cyan #49d4e9, green #61d99d, violet #baa8ff, amber #e4b56d. Spacing scale 4/8/12/16/24/32px, compact 2px corner radius for terminal modules. Keep semantic HTML. Do not invent new accent colours per widget. Initial CSS is tokenised rather than Tailwind to minimise dependencies; Tailwind is optional later.

## Responsive & interaction
Design at 1440px; verify 1280 and 1920 desktop and 390 mobile. Stack cards on small screens; wide tables scroll inside their own region, never the entire page. Production inspector must be collapsible/resizable on desktop and a usable mobile drawer or inline panel. Use accessible names, semantic headings, table headers, keyboard operation, focus restoration, contrast, reduced motion and non-colour status cues. WCAG 2.2 AA target; axe plus manual checks, not a claim of conformance. Static content renders before hydration. Display missing values as — / unavailable, not zero. Every synthetic surface visibly labelled.

## Review checklist
Screenshot each layout at 1440×900, 1920×1080 and 390px; test select/close/Escape, tabs, search, cross-filtering and navigation. Include provenance and methodology links when real data arrives. Original design PNGs in the separately supplied handoff are visual references. Current code is a minimal foundation, not pixel-perfect implementation: compact market and jurisdiction tables, sortable hardware evidence, keyboard search, three layouts and collapsible inspector are implemented; charts, verified policy timeline, moving ticker, draggable inspector and live integrations are still pending.
