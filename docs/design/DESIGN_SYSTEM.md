# NIRWASTE Design System
Version 0.1.0 | Proposed | 2026-12-11

## Direction
Operational software for a kitchen procurement operator who must see what will expire, what is needed, and which proposal needs a decision. `DESIGN.md` at the repository root holds the direction, palette, type scale, asset sources and licences. This file records how components behave. Indonesian interface, sentence case, specific action labels. No decorative illustration, pattern, gradient, glow, equal metric cards, or badges that mark no state.

- **Neutral surfaces**: white sheet on a light warm green-grey canvas, hairline rules, and one forest-green panel on the overview for the pending decision. Colour appears in actions, selection, status and data.
- **Terasering (`Terrace`)**: each batch is a span from today to the first date it can no longer be used, on a 0 to 14 day axis, first to expire on top. Green is usable, clay has two days or less, hatching is present but not usable. Every span prints its quantity and date.
- **Thumbnails name ingredients** at 20 to 28px, in pickers and tables only.

The only motion is the drawer, the side panel and control feedback, and it stops under `prefers-reduced-motion`.

## Tokens
Source of truth: `apps/web/app/styles/tokens.css`. Stylesheets: tokens, base, shell, controls, data, login, operations, intelligence.

Clay means a projection. Red means a recorded fact or a refusal: expired, blocked, rejected, failed. Status always pairs an icon with words. Dark mode is deferred.

Calculated contrast: ink on paper 16.52; ink-muted on paper 5.57, on canvas 5.02, on a selected row 5.01; accent on paper 8.10; control border on paper 3.48; projected text on a selected row 5.82; ink on the usable span 12.12 and on the clay span 12.29; white on the second-darkest calendar cell 4.87; clay bar on paper 3.83. On the centered forest-green login card (`#143D30`): white text 12.07, 78% white secondary text 7.98, white on input `#0D2B21` 15.17, white on primary button `#246C4F` 6.30 (hover `#2B7D5C` 5.01), lime focus ring `#A7CF55` 6.72.

## Typography
Switzer Variable only, at the scale in `DESIGN.md`. Figures align because every digit has the same width.

## Layout
A 220px sidebar on canvas holds the logo, three navigation groups (Ruang kerja, Operasional, Analisis dan keputusan) and the account. The work sheet is inset 8px and holds the context bar, the page header and the page. At 960px and below the sidebar becomes a drawer that takes focus, closes on Escape and returns focus to its trigger. Page gutters run from 16 to 32px. Wide tables scroll inside their own region, with the row name fixed on phones. Controls are 36px high with a pointer and 44px on touch layouts.

## Components
- Button: primary, secondary, destructive. A pending state prevents repeat submission.
- `ActionSheet`: a button that opens one entry form in a panel on the right, so the table stays visible on desktop. A refused save keeps the panel, the entered values and the reason.
- `IngredientThumb`: picture matched to the ingredient name, plant icon when nothing matches. Decorative; the name is always printed.
- `ItemPicker`: radio group with pictures up to eight ingredients, a select above that.
- `PageHeader`: title and page-level controls.
- `MetricsFilter`: period, provenance and reload in one bar, on the overview and in Persediaan. The dates open below the period; Escape or an outside click closes them, and a refused date reopens them.
- `StatusBand`: the share of ingredients needing attention, and five counts with an icon tile, on one surface. The tile is neutral at zero or without a value, danger for expired, amber for what is still ahead. "Tidak tersedia" when the server gave no value.
- `Priorities`: one row per ingredient, expiry risk before shortage, linking to where it is handled. Says so when a condition is unavailable.
- `StockSummary`, `WasteSummary`: usable share per ingredient, and disposals people recorded. Never summed across ingredients.
- `ItemPicker` with `flagged`: marks ingredients with projected expiry.
- `SummaryStrip`: three server metrics of one ingredient. Bars share one scale, disappear when units differ or a value is missing, and stay empty at zero.
- `ItemCondition`, `StockLedger`: one ingredient in depth, and all ingredients on one shelf-life axis.
- `ProcurementPanel`: the only dark surface. It redefines the ink and rule tokens for its contents. Estimated cost against budget with proposed quantities in a disclosure, then proposal status and the review button. Lime only here.
- `DemandCalendar`: weekday grid of recorded demand. A day without a record is hatched, never zero.
- `DailyFulfilment`: covered and unmet demand per projected day, with the figures in a table below.
- Table: right-aligned numerals with units, empty and error states.
- Stock bar: usable share of physical stock for one ingredient; both quantities are printed beside it, and an empty balance has no bar.
- Shelf life: first unusable date plus remaining days in words.
- Demand chart: solid history, dashed forecast in a grey zone after a marked boundary, broken line on missing dates, table alternative. No interval unless validated.
- Metric: value, unit, period, provenance. A missing value reads "Tidak tersedia", never zero or a dash.
- Proposal: evidence as a document, with status, budget, validity and the decision in a rail; confirmation dialog before any decision.
- Assistant result: outcome, whose words they are, pending proposal, ordered tool steps with their evidence, limits, references. No fabricated citations, progress or internal prompts.
- Reference data that is still loading is labelled as loading, never as missing.

## Localization and provenance
Format dates in Asia/Jakarta, currency IDR via locale formatting, quantity in canonical item units with precision preserved. Do not aggregate unlike units or convert pieces to kg without verified conversion. Clearly label observed, forecast, projected and simulation values; show source and cutoff. Simulation labeling is a product requirement, not a developer disclaimer. Never imply approval places an order.

## State vocabulary
Loading, empty, unavailable, error, success, stale, infeasible, pending, approved, rejected. Distinguish missing inputs from no risk. A stale result can remain visible with its timestamp but cannot be approved until refreshed. Preserve entered form values after recoverable failures; no optimistic approval or stock updates before server confirmation.

## Verification
Check responsive layouts at 1440×900, 1280×720, 1024×768, 768×1024, 390×844 and 360×800; keyboard-only navigation, accessible names, contrast, reduced motion, chart alternatives, loading/error/empty states and actual API integration. Use existing approved components rather than creating a second component system.

### NW-018 verification record (2026-12-13)
The rendered authenticated shell and operational pages were inspected at the default desktop viewport and at 390×844. The mobile drawer opened, exposed its navigation, and closed on Escape; operational tables stayed inside local horizontal scroll containers. The actual API-backed views preserved the server's unavailable values, item units and synthetic provenance. This verifies representative desktop/mobile rendering, not every specified 360/768/1440 breakpoint or a formal WCAG contrast audit; those checks remain for the broader accessibility review.

### Redesign verification record (2026-12-26)
See the record in `UI_SPECIFICATION.md` under "Agricultural intelligence redesign". Earlier records describe earlier interfaces.

### Redesign verification record (2026-12-28)
See "Contemporary harvest redesign" in `UI_SPECIFICATION.md`. Superseded in presentation by the Kontur redesign of the same day.

### Kontur redesign verification record (2026-12-28)
See "Kontur redesign" in `UI_SPECIFICATION.md`.

### Operational redesign verification record (2026-12-28)
See "Operational redesign" in `UI_SPECIFICATION.md`. The tokens and components above date from this redesign.

### Centered green login card update (2026-12-31)
See "Centered green login card" in `UI_SPECIFICATION.md` and section 10 of `DESIGN.md`.
