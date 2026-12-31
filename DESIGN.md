# NIRWASTE — Design Direction

## 01. Vision

NIRWASTE is an intelligent food procurement and waste prevention
platform that combines agricultural identity, operational intelligence,
forecasting, and human-centered decision-making.

Design concept:

**Contemporary Harvest Intelligence**

The product should express the intersection of nature, technology,
and analytical precision.

NIRWASTE must feel like a mature, independently designed AgriTech
product, not a generic SaaS template, student dashboard, or AI-generated
interface.

The design must be modern, sophisticated, expressive, and functional.

Minimalism must not mean emptiness.
Consistency must not mean repetition.
Visual complexity must not replace usability.

---

## 02. Design Research

Before implementation, independently study contemporary product
interfaces, editorial websites, and professional design systems.

### Starting references

| Reference | URL | Research focus |
|-----------|-----|----------------|
| Endor Labs | https://www.endorlabs.com/ | Primary reference for application structure |
| Source.ag | https://www.source.ag/ | Agricultural intelligence and forecasting |
| Oishii | https://oishii.com/ | Premium agricultural art direction |
| Attio | https://attio.com/ | Operational tables and navigation |
| Linear | https://linear.app/ | Interface refinement and interaction |
| Stripe | https://stripe.com/ | Financial data visualization |
| Raycast | https://www.raycast.com/ | Interaction quality and compact controls |
| xFarm | https://www.xfarm.ag/en | Agricultural management software |
| Awwwards | https://www.awwwards.com/ | Contemporary editorial composition |
| MaxiBestOf | https://maxibestof.one/ | Visual exploration |
| Mobbin | https://mobbin.com/ | Product interface patterns |

These are research references, not templates.

What was taken from Endor Labs is structure only: a rounded work
sheet on a tinted ground, a grouped sidebar with one clear active
state, a location and area breadcrumb, compact filters, and tables
whose rows start with a small picture tile. This was read from the
public website and its product screenshots. The signed-in product was
not accessible. Colour, type, shapes and imagery are NIRWASTE's own.

Do not copy their layouts, proprietary assets, branding, or exact
interface compositions.

Explore additional references independently.

Document the design principles selected from the research and explain
how they translate into an original NIRWASTE identity.

---

## 03. Design Principles

### 3.1 Organic identity, analytical precision

Use agricultural visual language selectively.

Natural imagery, organic forms, and warm materials can establish
identity, while data-intensive screens should remain precise,
structured, and easy to operate.

Avoid turning every screen into an agricultural marketing page.

### 3.2 Meaningful visual hierarchy

Create strong contrast between:

- Primary and secondary information
- Large and small typography
- Analytical and editorial sections
- Interactive and passive elements
- Critical and noncritical information

Users should immediately understand what matters and what they
can do next.

### 3.3 Composition over decoration

Use composition, typography, spacing, and imagery as the primary
design tools.

Decoration must support the content rather than compensate for
weak layout decisions.

### 3.4 Contemporary, not trendy for its own sake

Explore asymmetric layouts, adaptive grids, layered surfaces, and
purposeful motion.

Do not apply visual trends that reduce readability, efficiency,
or accessibility.

### 3.5 Operational integrity

Every displayed number, status, chart, and recommendation must
come from actual application data.

Unavailable information must remain unavailable.

Never fabricate metrics, historical trends, AI results, savings,
or operational events to improve visual appearance.

---

## 04. Visual Identity

### Brand personality

- Intelligent
- Grounded
- Contemporary
- Natural
- Precise
- Calm
- Confident
- Trustworthy

### Visual language

Combine:

- Editorial typography
- Contemporary enterprise software
- Agricultural photography
- Restrained natural textures
- Structured data visualization
- Intentional geometric composition
- Strategic color contrast

Retain the existing NIRWASTE logo unless the owner explicitly
authorizes a brand redesign.

---

## 05. Color System

The implemented palette. `apps/web/app/styles/tokens.css` is the
source of truth.

| Token | Color | Purpose |
|-------|-------|---------|
| Canvas | #F2F4EC | Sidebar and frame, summary surfaces, forecast zone in charts |
| Paper | #FFFFFF | Work sheet and every panel |
| Sunken | #E9ECE2 | Bar tracks, hover |
| Selected | #EFF4F1 | Selected row or option |
| Accent green | #1D5A41 | Primary action, active state |
| Accent tint | #CFE1D7 | Usable shelf life |
| Forest | #143D30 | Chart data and tooltips; the one dark panel, the procurement decision on the overview |
| Lime | #A7CF55 | On Forest: the procurement icon and planned budget. In charts: the value being read, outlined in Forest |
| Chart amber | #BE8412 | Unmet demand and expiry within two days, as a graphic |
| Chart terracotta | #A8432A | Expiry, as a graphic |
| Clay | #C56945 | Projected loss as a graphic (#9B4423 as text) |
| Ink | #1B201D | Primary text |
| Rule | #E3E6DC | Dividers and panel borders |

Surfaces are neutral with a slight warm green cast. Green has three jobs: the action to take, what
is selected, and stock or demand data. As a surface, Forest is the single exception:
one panel on the overview, never a second one on the same page. Lime
stays inside it and on the chart value being read. Sand and tinted page headers are not part of the
interface.

Define additional semantic tokens for:

- Primary text
- Secondary text
- Muted text
- Canvas
- Surface
- Elevated surface
- Border
- Interactive
- Focus
- Success
- Warning
- Danger
- Informational
- Disabled

Do not use the brand palette as a replacement for semantic colors.

Green does not automatically mean success.
Orange does not automatically mean danger.

Status colors must be chosen for meaning, contrast, and consistency.

### Color usage rules

- Avoid monochromatic green dashboards.
- Keep analytical surfaces neutral. One dark-green panel per page at
  most, and only for a decision that waits for a person.
- Keep operational tables readable and neutral.
- Use green only for actions, selection, and stock or demand data.
- Protect semantic warning and error colors.
- Do not introduce random gradients.
- Verify actual foreground/background contrast.

Refine the palette through rendered visual testing.

---

## 06. Typography

Switzer Variable is the only typeface, for display, interface,
figures and charts. Hierarchy comes from size, weight and spacing.
Do not add a serif, a second sans or a monospaced face.

The official file is served from
`apps/web/public/type/Switzer-Variable.woff2` (43 KB, weights 100 to
900) through `next/font/local`.

### Licence

Switzer is published by Indian Type Foundry on Fontshare under the
ITF Free Font License. The text is kept beside the font in
`Switzer-FFL.txt`. Self-hosting on our own site is permitted.
Modifying, subsetting, converting or redistributing the file is not,
and the licence names repositories as a form of redistribution.
Confirm this before the repository is made public.

### Scale

| Usage | Size | Weight |
|-------|------|--------|
| Login heading | 24px (22px on phones) | 600 |
| Page title | 26px | 600 |
| Leading figure (inventory condition, forecast risk) | 36px | 600 |
| Location share (overview) | 72px | 600 |
| Estimated cost (overview) | 36px | 600 |
| Key figure | 22–28px | 600 |
| Section title | 18px | 600 |
| Body | 15px | 400 |
| Table, controls | 14px | 400–600 |
| Label | 13px | 400–600 |
| Caption, axis | 12–12.5px | 400 |

Only the projected loss of the chosen ingredient reaches 36px, on
Persediaan and on Prediksi & Risiko. Importance comes from
position, weight and colour of meaning. Digits in Switzer all have
one width, so figures align in tables without a separate tabular
feature. Numbers in tables are right-aligned with their unit.

`text-rendering: geometricPrecision` is set on the document. Without
it small text loses its word spaces on 1x screens.

Avoid text below 12px and uppercase labels.

---

## 07. Layout System

Create a coherent but non-monotonous application.

Every page must respond to its own operational purpose.

### Layout patterns

Explore:

- Asymmetric compositions
- Responsive 12-column grids
- Variable-width analytical panels
- Full-width data sections
- Contextual detail panels
- Split-view workspaces
- Compact command toolbars
- Full-width tables
- Editorial compositions

Use these patterns only when appropriate.

Do not force the same bento grid or dashboard template onto
every route.

### Spacing

Use a consistent spacing system based primarily on:

4, 8, 12, 16, 24, 32, 48, 64 pixels.

Select spacing based on content hierarchy.

Avoid both excessive whitespace and visually compressed content.

### Surfaces

The work sheet is white, inset 8px in the canvas, with a hairline
border. Sections sit directly on it and are separated by space or one
rule.

A panel is used only for something that is a unit of its own: a group
on the overview, the chart and details of an ingredient, the decision,
or a form beside evidence. Each panel has either a hairline
border or a fill, never both. The three figures of an ingredient stand
on the sheet without a container.

Page gutters reach 32px, sections are 24–32px apart and panels have
24px of padding.

### Density

Controls are 36px high with a pointer and 44px on touch layouts
(960px and below, or a coarse pointer).

### Corners

| Shape | Value | Use |
|-------|-------|-----|
| Small | 2–4px | Bars, calendar cells |
| Control | 9px | Inputs, buttons, navigation |
| Panel | 16px | Panels, dialogs |
| Sheet | 18px | Work sheet |

All four corners are equal. No pills.

### Shadows

One shadow exists, for dialogs, side panels and the drawer. Panels do
not overlap or float. The centered login card is the exception: it sits
over the full-viewport vegetable backdrop with a soft shadow
(`0 24px 64px -16px rgb(6 18 13 / 58%)`).

---

## 08. Iconography

Use the existing Phosphor Icons package.

Do not introduce Lucide, Font Awesome, or another icon system.

Choose icons based on actual function.

Maintain consistent:

- Visual weight
- Size
- Alignment
- Interaction behavior

Suggested navigation icons:

- Overview: SquaresFour or ChartPie
- Inventory: Package
- Demand: ChartBar
- Forecast: TrendUp
- Procurement: ShoppingCart
- Waste: Trash or Recycle
- Suppliers: Truck
- AI Assistant: Sparkle
- Sign out: SignOut

Do not use letters as navigation icons.

Icon-only interactive controls require accessible names and
appropriate labels or tooltips.

Decorative icons must not compete with primary content.

---

## 09. Photography and Visual Assets

Agricultural imagery must feel authentic and professionally
art-directed.

Potential subjects:

- Fresh ingredients
- Indonesian agricultural landscapes
- Cultivated produce
- Greenhouse environments
- Food preparation
- Harvesting
- Natural materials
- Ingredient close-ups

Favor sophisticated editorial photography over generic stock
illustrations.

Use only original, generated, user-provided, or appropriately
licensed imagery.

Store optimized assets locally where appropriate.

Do not hotlink competitor assets or copy their branding.

### Implemented assets

All files are local, under `apps/web/public`.

| Asset | Use | Source and licence |
|-------|-----|--------------------|
| `photography/login-harvest.jpg` | Login (active) | AI-generated for NIRWASTE on 2026-12-31 (`image-generator`). 1344 × 756 (16:9), JPEG. Overhead flat-lay of corn, cherry tomatoes, herbs, green beans, carrots, red bell pepper, and halved squash arranged along the left and right edges of a matte deep forest green cloth, leaving the center clear for the centered sign-in card. |
| `photography/login-produce.webp` | Retained inactive (previous login) | Photograph "Preparing food" by [NordWood Themes](https://unsplash.com/@nordwood), published 14 January 2017. [Original on Unsplash](https://unsplash.com/photos/pYWrdKO5ksI), downloaded from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Preparing_food_(Unsplash).jpg). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): no credit required. Native 5184 × 3456, kept. Modified: mirrored, the navy cloth tinted forest green, a knife retouched out, saved as WebP quality 92. The food itself is not retouched. A real photograph, not AI-generated. |
| `ingredients/*.webp` | Ingredient thumbnails, 20–28px | AI-generated for NIRWASTE on 2026-12-28 with gpt-image-2.5 through Figma. Twelve foods, 160px. |

Thumbnails are allowed because they speed up recognition in pickers
and tables. They are never evidence of stock, quality or results.
`IngredientThumb` matches a picture to the ingredient's name; a name
without a match gets the Phosphor plant icon, never a wrong picture.

No other illustration, pattern, texture or decorative shape is used.

---

## 10. Login Experience

The login page must receive a complete visual redesign.

It is the strongest opportunity to establish the NIRWASTE identity.

### Creative direction

Owner-directed update (2026-12-31), superseding the earlier asymmetric
bottom-desk composition: a focused, centered forest-green sign-in card
(similar in structure to Discord or GitHub sign-in) framed by fresh
vegetables on a matching dark green cloth.

Implemented composition:

- One overhead flat-lay image (`photography/login-harvest.jpg`) fills the
  entire viewport (`object-fit: cover; object-position: center;`) on a
  fixed `#142f23` backdrop. Produce frames the left and right edges while
  the center cloth stays clear. The earlier `photography/login-produce.webp`
  is retained untouched on disk as an inactive asset.
- The sign-in card (`.login-card`, `min(100%, 440px)`) sits centered on
  the viewport with a `#143d30` (`--forest`) surface, crisp white text,
  muted white secondary copy (`rgb(255 255 255 / 78%)`), subtle light
  border (`rgb(255 255 255 / 16%)`), `16px` (`--radius-panel`) corners,
  and a soft elevation shadow (`0 24px 64px -16px rgb(6 18 13 / 58%)`).
- Inside the card: centered white NIRWASTE lockup (`160 × 24`), centered
  heading ("Masuk ke ruang kerja") and subtitle ("Akun dibuat oleh
  administrator lokasi Anda."), stacked email and password inputs on dark
  green `#0d2b21` (with matching `-webkit-autofill` styling and password
  visibility toggle), full-width green primary button (`#246c4f`, hover
  `#2b7d5c`, active `#1d5a41`) with white text, and error notice area.
- Keyboard focus rings inside the card switch to `--lime` (`#a7cf55`) for
  clear visibility on dark green. Text selection uses translucent lime with
  white text.
- The card rises into place once (`0.36s`), unless `prefers-reduced-motion`
  is set.
- The previous billboard statement ("Buat setiap Komoditas berarti."),
  bottom desk layout, and local demo-account disclosure dropdown were
  removed.

Do not add further marketing copy.

### Functional requirements

Preserve:

- Existing authentication endpoint
- Email and password fields
- Password visibility control
- Form validation
- Loading feedback
- Error messages
- Authentication security
- Operator and viewer access

Never expose demo or production credentials in the login UI.

Do not implement public registration or unsupported
password-recovery flows.

### Mobile experience

At `520px` and below, the centered card stays inset with `20px 14px`
viewport padding and `28px 22px 24px` internal padding, control height
expands to `48px` for comfortable touch targets, the heading scales to
`1.375rem` (`22px`), and a subtle dark scrim (`rgb(10 28 20 / 32%)`)
covers the backdrop so edge produce never competes with the card.

---

## 11. Application Shell

Create a structured, persistent application shell using the
existing Next.js App Router architecture.

### Sidebar

Include existing navigation destinations, workspace context,
active navigation state, and existing account information.

Group related destinations logically.

Suggested groups:

WORKSPACE
- Overview

OPERATIONS
- Inventory
- Demand
- Waste

INTELLIGENCE
- Forecast
- Procurement
- AI Assistant

Place supplier navigation according to the actual implemented
workflow rather than inventing a new route.

Use Phosphor Icons and visible text labels.

Implemented: 220px on the canvas. The active item is a white shape with
a hairline border and a filled green icon. The account sits at the
foot. The sidebar carries no artwork.

### Header

Provide contextual information and actual available actions.

Avoid filling every page header with unnecessary controls.

Do not invent notifications, global search, or account-management
features solely for decoration.

Implemented as two parts:

- `ContextBar`: location selector and the operational date
  or loading state.
- `PageHeader`: title and the controls that scope the page, on plain
  paper. Every page uses the same header.

The ingredient picker shows up to eight ingredients as pictures with
names, and falls back to a select above that.

### Responsive navigation

Desktop:

- Persistent, clearly structured navigation
- Sufficient content width for analytical screens
- Optional collapse only if supported by useful behavior

Mobile:

- Accessible navigation drawer or equivalent responsive pattern
- Logical focus movement
- Clear active destination
- No horizontal document overflow

---

## 12. Overview Dashboard

The overview should operate as an intelligence workspace,
not a collection of decorative cards.

### Composition

Create an asymmetric analytical layout.

The visual hierarchy should prioritize:

1. Current operational priorities
2. Inventory and expiry conditions
3. Demand and forecasting
4. Procurement and pending proposal evidence
5. Recorded waste

Use large quantitative typography selectively.

Use compact secondary metrics and meaningful supporting charts.

Prefer one primary analytical visualization with supporting
panels over many equal-sized charts.

The page answers one question: what is happening across the location,
and what needs a person today. It has no ingredient selection, demand
chart or batch timeline; those belong to Persediaan.

Implemented composition:

1. Page title with one filter bar: period, provenance, reload.
2. Status band, the focal point: the share of ingredients that need
   attention (72px, danger when something must be handled today). Beside
   it five counts on equal columns, icon and number on one line, label
   below, then cutoff, projection window and provenance. One surface, no
   photograph, no separate cards. Without a known share, a sentence.
3. "Prioritas hari ini": one row per ingredient, in two groups. Expiry
   risk comes first, with large coloured amounts, most urgent on top.
   Projected shortage follows, quieter, with one link to procurement.
   Every row opens the page that handles it. Five rows per group, the
   rest on demand. Beside it, the forest panel: estimated cost leads,
   then its share of the budget and what remains. Below a rule, the
   proposal status and the review button.
4. Usable against physical stock per ingredient, beside recorded waste.
5. All metrics with period and provenance in one disclosure.

Indicator icons: `PackageIcon` ingredient types, `CalendarXIcon` expired,
`ClockCountdownIcon` expiring tomorrow, `HourglassMediumIcon` projected
expiry, `ChartLineDownIcon` projected shortage. Only the icon tile takes
colour: green for the ingredient total, danger for expired stock, amber
for anything still ahead. At zero, or without a value, the tile is
neutral. The count and label carry the meaning without colour. On this
page amounts in the priorities follow the same colours; elsewhere clay
still marks projected expiry.

Rows open Persediaan, Limbah or Pengadaan with the ingredient already
selected.

There is no total stock figure. The API reports stock per ingredient,
and a kilogram of rice and a kilogram of milk do not add up to a
quantity anyone can act on. The page counts ingredients, never sums
their quantities. Projected shortage comes from the saved risk report.
When a source fails to load, its condition reads "Tidak tersedia" and
the page never claims that nothing is wrong.

### Requirements

- Preserve the date and provenance filters. Ingredient selection lives
  in Persediaan.
- Distinguish physical stock from usable stock.
- Distinguish recorded waste from projected expiry.
- Clearly identify synthetic data.
- Preserve unavailable and stale states.
- Display real persisted evidence only.

Do not create fictional trends, percentage changes, or
notifications.

---

## 13. Inventory and Master Data

Design these pages as professional operational workspaces.

### Recommended composition

- Contextual page header
- Compact operational toolbar
- Search and filters where supported
- High-quality data tables
- Contextual row actions
- Existing detail or editing workflows

Inventory data should communicate:

- Ingredient identity
- Quantity and unit
- Physical versus usable stock
- Batch identifiers
- Expiry
- Eligibility
- Supplier information where applicable

### Implemented composition

Five tabs keep the page short. The ingredient picker is shared by every
tab except "Semua bahan"; a clay dot marks projected expiry.

| Tab | Content |
|-----|---------|
| Kondisi bahan | Projected expiry, usable stock and predicted demand on one bar scale; demand chart; shelf life of batches; stock and risk details |
| Batch | FEFO batch ledger, new batch, stock movement |
| Barang masuk | Inbound and receipt |
| Semua bahan | Every ingredient on one 14-day shelf-life axis, with projected expiry and recorded waste |
| Data master | Ingredients, suppliers, supplier terms, sources |

Period and provenance apply to "Kondisi bahan" and "Semua bahan" and
appear only there. The other tabs keep working when metrics fail.

### Tables

- Use strong column alignment.
- Right-align numeric quantities and currency.
- Maintain readable row density.
- Use subtle separators.
- Clearly communicate semantic status.
- Preserve existing pagination where implemented.
- Do not introduce horizontal document overflow.

Use panels or dialogs for detailed actions when appropriate.

Preserve supplier creation, rename, deactivation, and supplier
term behavior.

---

## 14. Historical Demand

Treat demand as a structured data-management workflow.

Prioritize:

- Historical observations
- Date coverage
- Item identity
- Quantity and unit
- Source provenance
- Import status
- Data availability

Create a refined CSV-import experience using existing
validation and import capabilities.

Use charts only when supported by actual data.

Do not add fictional data-cleaning, forecasting, or upload
capabilities.

---

## 15. Forecast and Risk Analysis

This page should feel like a specialized analytical tool.

### Visualization

Use a carefully composed, prominent forecast chart.

Distinguish:

- Historical demand
- Predicted demand
- Forecast cutoff
- Forecast horizon
- Missing observations
- Unavailable forecast results

Use solid and dashed lines, markers, labels, or other accessible
visual distinctions where appropriate.

Never treat missing data as zero.

Do not fabricate uncertainty intervals.

### Risk evidence

Present existing FEFO projections, expiry risk, shortage,
batch evidence, and confirmed inbound clearly.

Explain model and provenance metadata through appropriate
secondary information.

The operational forecasting model remains provisional.

Do not visually represent public retail benchmark accuracy as
restaurant ingredient-demand accuracy.

### Implemented composition

1. Title with one parameter bar: operational date, horizon, ingredients
   to calculate, and the action. These describe the next calculation. The
   ingredient checkboxes open from the bar; viewers do not see it.
2. One line naming the saved result: ingredients, cutoff, horizon. Below
   it, the ingredients in that result as a text strip. Choosing one
   changes what is inspected, never what is calculated. Each shows its
   leading condition: projected expiry, otherwise unmet demand.
3. A 70:30 split shared by every row. Demand chart on the left, 42 days
   of history and the forecast. On the right, behind one rule, projected
   expiry (36px), unmet demand (22px) and stock. The server's status
   stands with the expiry figure because it says nothing about shortage.
4. FEFO batch table beside daily fulfilment.
5. "Dasar analisis": model, provenance, cutoff, horizon, the provisional
   notice, limitations, evidence IDs and loading by ID. Recorded waste
   stands beside it, apart from the projections.

Clay marks projected expiry and amber marks unmet demand, each with an
icon or a label. Up to 1180px the split becomes one column.

---

## 16. Procurement

Design procurement as a decision-oriented workspace.

### Key hierarchy

- Available budget
- Estimated commitment
- Remaining budget
- Item priorities
- Order constraints
- Procurement recommendations
- Inventory and risk evidence
- Proposal lifecycle

Use quantitative typography and structured tables.

Avoid presenting estimated cost as actual expenditure.

### Proposal review

Create a deliberate review experience that highlights:

- Proposal status
- Recommendation evidence
- Quantities
- Budget
- Expiration
- Existing limitations
- Required human decision

Approval and rejection must retain existing confirmation
and authorization behavior.

Do not create automatic ordering, payment, or approval.

Respect pending, approved, rejected, stale, and expired states.

---

## 17. Waste Management

Create a focused operational layout for:

- Recorded waste events
- Linked batches
- Waste quantities
- Available reasons
- Existing dates and source information

Distinguish recorded waste from forecasted expiry.

Use semantic colors without creating unnecessary alarm.

Preserve existing validation and ledger consistency.

Do not claim actual waste reduction unless supported by
appropriate verified evidence.

---

## 18. AI Assistant

Build an original intelligence workspace.

Do not create a generic ChatGPT clone.

### Composition

Explore a workspace combining:

- Request composer
- Operational constraints
- Results and evidence
- Tool activity
- Recommendation summary
- Proposal review navigation

On wider screens, consider separate context and result regions.

On smaller screens, prioritize a clear sequential workflow.

### Requirements

- Preserve explicit budget constraints.
- Preserve item priority and order bounds.
- Display actual tool execution results.
- Distinguish verified evidence from provider narrative.
- Preserve partial and unavailable statuses.
- Display verified fallback information honestly.
- Preserve idempotent retry behavior.
- Link only actual persisted proposals.

Do not fabricate AI success.

The agent cannot approve procurement proposals.

Viewer access must retain existing restrictions.

---

## 19. Data Visualization

Charts must support decisions rather than serve as decoration.

### Requirements

- Clear axes and units
- Understandable dates
- Meaningful legends
- Accessible contrast
- Actual numeric values
- Proper empty and unavailable states
- Responsive chart containers

Use color, line style, and textual labels together.

Do not rely on color alone.

Avoid:

- Fake sparklines
- Random chart gradients
- Unnecessary 3D graphics
- Excessive chart ornamentation
- Misleading scales
- Fabricated trends
- Unsupported forecast confidence intervals

Reuse the existing chart implementation where practical.

Introduce a new visualization dependency only when a confirmed
requirement cannot be satisfied reasonably with the current stack.

---

### Implemented visualizations

| Visualization | Page | Rule |
|---------------|------|------|
| Demand columns | Demand | One rounded column per day from zero. A recorded zero is a 2px stub; a day without a record is hatched. Records from different sources stand side by side, never summed. |
| Weekly heatmap | Demand | Weekday by week, last eight weeks, five equal steps of one green from zero. The day read here is marked in the columns, and the reverse. |
| Forecast line | Inventory, forecast | Straight segments between recorded days, dashed forecast in a tinted zone after a marked boundary. Gaps stay gaps; no interval, because the model reports none. |
| Shelf-life timeline | Inventory | Today to 14 days, with a mark on the first unusable date. Amber for two days or less, terracotta when past, hatched when not usable or unknown. |
| Waste stack | Overview, waste | Recorded waste of one ingredient, split by measurement method and data source. The API does not return the recorded reason, so the chart does not claim one. |
| Budget use | Overview, procurement | Estimated cost per ingredient against the operator's budget. The empty track is what remains. No percentage. |
| Daily fulfilment | Forecast | One row per day: covered part forest, unmet part amber, from the risk report. |
| Risk measures, common-scale bars | Forecast, inventory | Quantities of one ingredient in one unit on one scale. No bar when a value is missing. |
| Usable share | Overview | Usable part of physical stock, one bar per ingredient. Bars are not comparable between ingredients. |

Charts live in `components/charts`, share the `--chart-*` tokens and
`app/styles/charts.css`, and use no chart library. Forest carries data.
Lime marks the value being read, always with a forest outline, because
it is too light on paper to carry meaning alone. Amber means demand that
stock cannot meet, or expiry within two days; terracotta means expiry.

Each chart is one tab stop. Arrow keys move between values, Home and End
jump, Escape closes. The tooltip leads with the exact value and unit, then
names its source; the same text is announced to assistive technology.
Only one tooltip is open at a time.

Every chart prints its values or offers them as a table.

---

## 20. Interaction and Motion

Motion should provide clarity and feedback.

Appropriate uses:

- Button feedback
- Disclosure transitions
- Navigation state changes
- Dialog entry and exit
- Contextual detail panels
- Chart interactions
- Loading feedback

Keep interactions subtle and responsive.

Typical transition durations: 120–240ms.

Respect prefers-reduced-motion.

Avoid scroll-jacking, continuous decorative animation, excessive
parallax, and delayed interaction.

---

## 21. Responsive Design

Review actual rendering at:

| Viewport | Purpose |
|----------|---------|
| 1440 × 900 | Large desktop |
| 1280 × 720 | Standard laptop |
| 1024 × 768 | Small desktop/tablet landscape |
| 768 × 1024 | Tablet portrait |
| 390 × 844 | Mobile |
| 360 × 800 | Narrow mobile |

Requirements:

- No horizontal document overflow.
- Tables can scroll within their intended containers.
- Forms remain readable and operable.
- Primary actions remain accessible.
- Text does not clip.
- Dialogs fit available viewport space.
- Navigation remains accessible.
- Charts remain meaningful at narrow widths.

Do not hide essential functionality merely to make mobile
screens visually clean.

---

## 22. Accessibility

Target WCAG 2.2 AA accessibility principles.

Verify:

- Text contrast
- Non-text contrast
- Focus visibility
- Keyboard navigation
- Accessible form labels
- Accessible icon controls
- Dialog focus management
- Focus restoration
- Error feedback
- Semantic document structure
- Reduced motion
- Touch target usability

Preserve existing accessible confirmation and authentication
workflows.

Do not sacrifice accessibility for visual appearance.

---

## 23. Application States

Every redesigned feature must retain relevant existing states:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Empty
- Unavailable
- Error
- Unauthorized
- Stale
- Partial
- Successful

Use context-specific empty and error states.

Avoid generating decorative illustrations and filler
paragraphs for every unavailable state.

Data unavailability is not equivalent to zero.

---

## 24. Frontend Architecture

Preserve the existing application architecture.

Stack:

- Next.js App Router
- React
- TypeScript
- Bun
- Phosphor Icons
- Existing API integration
- Existing styling and design-token mechanisms

Use the actual repository manifests as the source of truth.

Maintain:

- Feature-based modules
- Route groups
- Shared application layouts
- Clear component responsibilities
- Server/client boundaries
- Type-safe data integration

Do not combine all application pages into a single file.

Avoid unnecessary frontend dependencies and UI frameworks.

Extract shared components only when they serve real recurring
requirements.

Remove obsolete styles and components after verifying that they
are no longer used.

---

## 25. Anti-Slop Checklist

Reject:

- Generic admin dashboard templates
- Identical page layouts
- Excessive KPI cards
- Unnecessary bento grids
- Random purple gradients
- Generic glassmorphism
- Oversized rounded containers
- Excessive pill-shaped controls
- Decorative badges
- Repetitive card compositions
- Arbitrary decorative numbering
- Unnecessary explanatory text
- Fake metrics
- Decorative charts without meaning
- Generic centered login cards on blank backgrounds (the owner-approved
  forest-green sign-in card in section 10 is the intentional exception)
- Letter-based navigation icons
- Unnecessary shadows
- Placeholder illustrations
- Gratuitous animations
- Unnecessary frontend dependencies
- Large monolithic components

A design element is justified when it contributes to:

- Understanding
- Navigation
- Interaction
- Accessibility
- Brand identity
- Operational decision-making

Otherwise, remove it.

---

## 26. Scope Boundaries

This is a frontend redesign.

Preserve:

- Existing API contracts
- Database schema
- Authentication
- Authorization
- Location isolation
- CSRF and Origin validation
- Session behavior
- Agent safety
- Procurement constraints
- Human approval workflow
- Forecasting defaults
- Research artifacts
- Historical evaluation outcomes

The provisional operational forecast remains
last_observation_naive / baseline-v1.

The public benchmark and synthetic policy evaluation remain
separate.

Do not modify production forecasting or procurement policies
to improve demonstration results.

Do not introduce unsupported features or invent application
capabilities.

---

## 27. Implementation Process

### Phase 1 — Audit

Inspect every existing route, component, and design token.

Capture baseline screenshots if available.

Identify concrete visual and usability problems.

### Phase 2 — Research

Study real contemporary product interfaces.

Build a visual direction and compare typography, layout,
color, and imagery alternatives.

### Phase 3 — Foundations

Implement:

- Typography
- Color tokens
- Spacing
- Surface system
- Interactive controls
- Iconography
- Shared application shell

### Phase 4 — Login

Create and refine the complete authentication experience.

### Phase 5 — Operational pages

Redesign overview, inventory, master data, demand,
and waste.

### Phase 6 — Intelligence pages

Redesign forecasting, risk analysis, procurement,
proposal review, and AI Assistant.

### Phase 7 — Refinement

Inspect all actual rendered routes.

Identify repetitive compositions, unnecessary elements,
poor spacing, and typography problems.

Iterate until the interface is cohesive and distinctive.

### Phase 8 — Verification

Run existing frontend quality checks.

Use the existing guarded verification environment where
database integration is required.

Record actual results and remaining limitations.

---

## 28. Acceptance Criteria

The redesign is complete only when:

- Every existing frontend route has been reviewed.
- The typography system has been replaced coherently.
- Login has a distinctive agricultural identity.
- Pages have meaningful visual variety.
- Navigation uses Phosphor Icons.
- Data-heavy interfaces remain efficient.
- Forecast and risk evidence is clearly distinguished.
- Procurement human approval remains functional.
- AI results remain grounded in actual evidence.
- Operator and viewer behavior is preserved.
- Responsive layouts have been inspected.
- Keyboard accessibility has been verified.
- No fabricated data or unsupported functionality exists.
- Existing frontend quality checks pass.
- Design documentation matches implementation.

Do not claim verification that was not performed.

---

## 29. Final Deliverables

- Redesigned NIRWASTE frontend
- Updated design system documentation
- Typography and color decisions
- Reference research summary
- Asset provenance
- Before-and-after screenshots where supported
- Desktop and mobile review evidence
- Quality-check results
- Remaining limitations

Do not commit, push, deploy, or modify release status without
owner authorization.

The final product should feel intentionally designed,
contemporary, and unmistakably NIRWASTE.

## Visual Assets and Graphic Direction

This section is the refined direction of 2026-12-28. Where an earlier
section differs, this one applies.

An earlier version used an illustrated terrace scene, topographic
patterns, botanical line art, leaf-shaped corners, tinted headers, an
overlapping card and very large figures. All were removed because they
made the screen look creative without helping the operator.

### The test

Would this element belong in commercial software that someone uses all
day? If it exists only for effect, leave it out.

### Where visual character comes from

- Data: demand and forecast charts, shelf-life timelines, the weekly
  heatmap, common-scale bars, budget use, proposal status.
- Typography: Switzer Variable, set small and tight with clear steps
  between title, figure and label.
- Precision: aligned numbers, consistent spacing, hairline rules.
- Photography: one food photograph, on login only.
- Recognition: small ingredient thumbnails in pickers and tables.

### Do not add

- 3D scenes, mascots or page illustrations.
- Background patterns, textures or decorative shapes.
- Asymmetric or oversized corner radii.
- Overlapping or floating panels.
- Coloured section backgrounds.
- Hero areas or figures above 26px in the workspace.
- A card around every section.

### Assets

Use original or appropriately licensed files, stored locally and
optimised. Record source and licence in section 09. An asset must not
obstruct text or controls, reduce contrast, cause horizontal overflow,
or suggest operational data that does not exist.
