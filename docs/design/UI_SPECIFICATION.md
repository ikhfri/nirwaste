# NIRWASTE UI Specification
Version 0.1.0 | Proposed | 2026-12-11

## Scope and authority
PRD defines behavior; API_CONTRACT defines transport; DATA_SPECIFICATION defines units and provenance; DESIGN_SYSTEM defines presentation. This document specifies a single-location operator workflow. Do not fabricate endpoints, UI data or success states. Resolve contract gaps before implementing affected features.

## Navigation
| Route | Purpose | PRD |
|---|---|---|
| / | Overview | FR-08 |
| /inventory | Items, batches, movements | FR-02 |
| /demand | History and import | FR-01 |
| /forecast | Forecast and risk analysis | FR-03, FR-04 |
| /procurement | Supplier terms, plans, proposals | FR-05, FR-07 |
| /agent | Agent workspace | FR-06 |
| /waste | Waste recording and analytics | FR-09, FR-08 |

Sidebar labels: Ringkasan, Persediaan, Permintaan, Prediksi & Risiko, Pengadaan, Asisten AI, Limbah. Header shows authorized location, data mode, session menu. Viewer has read-only access; operator mutations require server authorization. Proposed auth flow, owner-approved: POST/GET/DELETE /session, server-side revocable sessions in secure HttpOnly cookies, CSRF token required on cookie-authenticated mutations, operator/viewer roles, administrative CLI provisioning and no public registration. Session credentials use the configured authentication adapter.

## Screen contracts
### Overview
Location-wide operational summary; no ingredient selection. Show the operational status, number of ingredient types, ingredients that are expired, expiring tomorrow, projected to expire or projected short, usable against physical stock per ingredient, pending proposals, estimated cost and remaining budget, and recorded waste for the selected period. Order priorities by urgency and link each to the page that handles it. Render provenance and time windows explicitly. Never calculate business KPIs or sum quantities across ingredients in the browser; counting ingredients with a server-reported value is allowed. API: GET /metrics, /risk-reports/{id} and /procurement-plans/{id}, the last two through the IDs in metric provenance.

### Inventory
Tabs: item condition, batches, inbound, all items, master data. Item condition shows projected expiry, usable and physical stock, forecast demand, unmet demand, batch shelf life and demand history with forecast. List items and batches with physical/usable quantities, unit, expiry, eligibility and source. Actions: create item/batch; add receipt/consumption/adjustment/discard movement through ledger; view inbound. Expired batches must be visibly ineligible; never edit stock balance directly. API: /items, /inventory/batches, /inventory/movements, /inbound, /metrics, /risk-reports/{id}, /forecasts/{id}, /demand. Location membership is administrative; no public user management UI in MVP.

### Demand
Register source provenance through GET/POST /sources before accepting operational records. CSV import includes source metadata, selected file and explicit submit. POST /imports/demand; show accepted count or row-level rejection errors; atomic import means no success if any row is invalid. History table and chart use GET /demand; distinguish observed sales from true demand. Do not claim stockout-adjusted demand if not available.

### Forecast and risk
Select item(s), as-of date and horizon; default to seven days and allow 1–30 days. Out-of-range requests and horizons unsupported by the selected model are rejected with 422; show an actionable error and no partial points. Create snapshot, then forecast and risk report using POST /snapshots, /forecasts, /risk-reports. Persisted results reload through GET /forecasts/{id} and GET /risk-reports/{id}; evidence details use GET /evidence/{id}. Display model/version, cutoff, status, forecast points, limitations and batch projections. Display unavailable when history is insufficient. Do not show calibrated confidence or risk probabilities unless returned with validation. Show projected shortage separately. Results retain snapshot context.

### Procurement
View and create suppliers, select suppliers for terms, and edit supplier names or active status through GET/POST/PATCH /suppliers. Supplier codes are immutable; deactivation preserves history and removes active terms from future recommendations. Reactivation does not restore terms. Maintain at most one active supplier term per ingredient/location. Create or update terms only through supported routes. Input an explicit non-negative budget, a complete ordered item-priority list, safety targets and finite bounds; POST /procurement-plans against snapshot/forecast. Display proposed quantities, expected arrival, costs, total budget, infeasibility and tradeoffs. Reload persisted plans with GET /procurement-plans/{id}. Create pending proposal with POST /proposals; list/detail via GET /proposals and /proposals/{id}. Approve/reject using expected_version and optional reason via POST /proposals/{id}/decision. Handle 409 stale by requiring new analysis; no automatic retry of stale approval. Approval records a decision only; never claims supplier order placed.

### Agent workspace
Desktop two-column conversation and evidence pane; mobile stacked evidence disclosure. User enters a question; POST /agent/runs; pending state while server runs, then render explanation, evidence IDs and optional proposal. Example prompts: 'Bahan mana yang berisiko terbuang?' and 'Susun rekomendasi pengadaan tujuh hari.' No simulated streaming or fabricated tool activity; display execution progress only if backend provides it. Approval uses the same proposal UI and authorization as procurement. If LLM unavailable, offer navigation to deterministic analysis, not fake agent output. Conversation persistence or multi-turn context is not assumed by current contract. Before submission, retain the exact request body and idempotency key in actor/location-scoped session storage. If delivery is uncertain, disable a different submission and offer an explicit same-key replay to recover the stored result; never silently create a replacement mutation with a new key.

### Waste
Select eligible location and required batch, quantity, date, reason and measurement kind. POST /waste records discard and waste atomically; reject duplicate event and quantity above stock. Display measured versus simulated waste separately. Historical metrics via GET /metrics. No double counting with movement ledger.

## Error and interaction contract
401: return to supported authentication flow; 403: show access denied; 404: show unavailable resource; 409: refresh state or re-evaluate proposal; 413: file too large; 422: field/row feedback; 429: respect retry policy; 503: dependency unavailable. Retain input where safe. Mutation buttons disabled while pending; use server idempotency contract and preserve the original request body and key for same-request replay. For an uncertain agent response, show a specific recovery action, block changed/new agent submissions until replay resolves, and render the actual recovered API result. Server is authority on location, roles, quantities and decisions.

## NW-018 implementation evidence
The authenticated shell uses `GET/POST/DELETE /session` through the same-origin Next.js `/api` proxy. The proxy allowlists session routes and the exact NW-018 location route/method pairs, forwards HttpOnly cookies and CSRF/idempotency headers, rejects a foreign browser `Origin`, and forwards same-origin mutations to the API without exposing API credentials in client configuration. The browser does not persist session credentials. `GET /session` is the authority for the current user, CSRF token and authorized public location UUIDs; expired sessions return to the sign-in screen. Operator and viewer presentation follows the current membership role, while the API remains authoritative for every write.

Implemented authenticated pages are `/`, `/inventory`, `/demand` and `/waste`. The inventory page uses server batches, metrics, supplier terms, inbound, and master-data APIs; demand supports item/date filters, cursor pagination and CSV import; waste records against an existing physical batch and displays the API's recorded waste metrics; inbound receipt uses the versioned receive operation. Source forms distinguish synthetic generator IDs from observed/derived UTC acquisition times and content hashes; derived records require selected same-location parent sources and a transformation version. Operator forms are omitted for viewers. Forecast/risk and procurement routes were activated in NW-019; agent remains deferred to NW-020. The application shell, demand import/retrieval, derived source lineage, role presentation, session expiry and logout were exercised in a real browser against an isolated PostgreSQL API. Replaying a source identity did not create another source, and the required source-origin field prevented an empty submission. A 390×844 viewport confirmed wide tables scroll within their wrappers; mobile navigation opened and dismissed with Escape.

## NW-019 implementation evidence
`/forecast` creates and reloads server-persisted snapshots, provisional forecasts and FEFO risk reports using the selected operational date and 7-day default horizon. The UI distinguishes historical simulated demand from predictions, displays the `simulated_demand` provenance, model/version/cutoff, actual waste separately from projected expiry, and the server's item and batch evidence. `/procurement` requires an explicit integer IDR budget, a complete operator ranking and finite maximum for every item; it reloads persisted recommendations and proposal evidence without reproducing optimization or money calculations in the browser. The 2026-12-14 isolated browser run used forecast `e2e4fa4c-ebae-4e9b-9e67-2f4bf81d176c`, risk `c846492c-4c0f-4079-bbf1-3ec185b534e4`, and snapshot `9be0578f-632f-44d7-ad4b-4f338fe94408`. The provisional `last_observation_naive` / `baseline-v1` plan `49a28f5b-ccca-41f4-a1da-75f735423cb4` used a Rp500,000 budget, recommended 10, 7, 13 and 4 kg across four item series, estimated Rp306,000, and showed Rp194,000 remaining. This is an estimate, not actual spending. Pending proposal `5cfac6b6-76ed-4320-84b7-93165fb9ad9f` displayed its plan/snapshot/risk lineage and Jakarta expiry. Earlier browser proposals `f3cfae14-58b5-4399-85d9-de27c9a4ffa5` and `25b444c6-7291-4617-bc97-b1db415b8d5f` were approved and rejected by explicit operator confirmation; expired proposal `5a069d0c-d426-4b92-8c34-33659bd00a57` and stale proposal `95145e77-e6d8-4318-8489-fb2bb70cfca8` displayed non-actionable states. API checks returned 409 for expired/stale decisions and 403 for viewer decision writes; viewer proposal reads returned 200. Approval did not submit purchasing or payment; all observed movement timestamps preceded the decision records. The isolated database remained at Alembic head `1eac8a05914a`; the development database remained at the same head with `nw002_probe=16016`. No dependencies were added. Desktop and mobile forecast/procurement screens and the confirmation dialog were captured and inspected in the browser; the capture interface supplied inline images but no filesystem paths, so the screenshot-path deliverable remains outstanding and NW-019 remains open.

## Acceptance tests
1. Operator imports valid history, records batch, runs forecast/risk/plan, creates and approves a proposal; actual decision is persisted and no supplier order occurs.
2. Invalid CSV rejects atomically with actionable row errors; missing data never renders as zero.
3. Viewer cannot mutate via UI or API; direct route access does not bypass checks.
4. Stale proposal returns 409, remains unapproved and presents re-analysis action.
5. Agent unavailable does not fabricate an answer; deterministic features remain accessible.
6. Waste recording creates one discard only; retries do not duplicate stock changes.
7. All pages support keyboard, responsive layout and explicit provenance; no invented chart values.
8. Supplier setup supports create, select, rename and deactivate; codes cannot be edited, inactive suppliers cannot receive new terms, historical terms remain visible, and reactivation does not reactivate terms.

## Dashboard and analytics presentation
Metrics use the response and date/provenance semantics in API_CONTRACT.md. The overview renders each metric's unit, period, availability, provenance and limitations from the API, and never aggregates or derives business metrics in the browser. Physical/usable/expired/expiring inventory, demand, recorded waste, projected risk, procurement estimates and proposal decisions remain distinct. The dashboard and agent route are implemented under NW-020; formal accessibility review remains part of NW-022.

## NW-019R architecture and verification record (2026-12-14)

The original `apps/web/app/components/workspace.tsx` combined session handling, shell/navigation, data loading, forms and every operational page in 2,697 lines. It was removed; those responsibilities now live in the workspace provider (443 lines), dashboard shell (210 lines), route composition and feature modules. The original `apps/web/app/components/analysis-workspace.tsx` was 1,690 lines; its current coordinator is 896 lines, with forecast results (299 lines), procurement results (320 lines), decision dialog, shared evidence, types and formatting extracted. The `apps/web/app/[...slug]/page.tsx` catch-all is removed and each route has its own `page.tsx`. Inventory remains a focused but substantial 804-line page; inbound and supplier management are separate modules. These line counts describe the current implementation and do not represent a size target.

The App Router now uses `app/(dashboard)/` for `/`, `/inventory`, `/demand`, `/waste`, `/forecast`, `/procurement` and `/agent`, preserving public URLs. A separate `(auth)` route group was not introduced because sign-in remains the existing signed-out shell at the same URLs. `app/layout.tsx`, route layouts and `page.tsx` files remain Server Components; the session provider, navigation, feature route coordinators and interactive forms/results are Client Components. `app/api/[...segments]/route.ts` remains the same-origin proxy and retains its route/method allowlist, origin validation, HttpOnly session forwarding, CSRF/idempotency headers, no-store behavior and timeout. API request/error handling remains centralized in `app/lib/api.ts`.

The verified tree is:

```text
apps/web/
├── app/
│   ├── (dashboard)/
│   │   ├── agent/page.tsx
│   │   ├── demand/page.tsx
│   │   ├── forecast/page.tsx
│   │   ├── inventory/page.tsx
│   │   ├── procurement/page.tsx
│   │   ├── waste/page.tsx
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── api/[...segments]/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── lib/api.ts
├── components/layout/{dashboard-shell,primary-navigation}.tsx
├── components/shared/{data-table,evidence,forms}.tsx
├── features/
│   ├── analysis/{analysis-route,analysis-workspace}.tsx
│   │   └── {format,types}.ts
│   ├── demand/{demand-page,demand-route}.tsx
│   ├── forecast/forecast-results.tsx
│   ├── inbound/inbound-panel.tsx
│   ├── inventory/{inventory-page,inventory-route}.tsx
│   ├── master-data/selectors.tsx
│   ├── overview/{overview,overview-route}.tsx
│   ├── procurement/{decision-dialog,procurement-results}.tsx
│   ├── suppliers/supplier-management.tsx
│   ├── waste/{waste-page,waste-route}.tsx
│   └── workspace/{provider.tsx,types.ts}
└── lib/format.ts
```

The tree is organized around `components/layout`, `components/shared`, `features` and `lib`; route files compose their owning feature. No second application source root or backend was added. The global icon dependency is pinned to `@phosphor-icons/react` 2.1.10 in `package.json` and `bun.lock`, the registry’s latest stable version checked for this change. Navigation uses `SquaresFourIcon` (Ringkasan), `PackageIcon` (Persediaan), `ChartBarIcon` (Permintaan), `ChartLineUpIcon` (Prediksi & Risiko), `ShoppingCartIcon` (Pengadaan), `RobotIcon` (Asisten AI placeholder) and `TrashIcon` (Limbah), with 20px sidebar icons, visible labels, `aria-current`, and decorative icon hiding.

Real-browser verification used an operator account and explicitly guarded isolated PostgreSQL database `nirwaste_nw016r_verify_nw018_20261213_a1`, head `1eac8a05914a`. The original seed-42 bundle was not changed. A separate test-only synthetic run (seed 42, historical dates 2026-08-16 through 2026-12-13) supplied 600 historical observations for five items; no evaluation rows were imported. The current Jakarta cutoff (2026-12-14) produced available provisional `last_observation_naive` / `baseline-v1` forecast `f5a296dd-a142-48d8-bcb2-3d00a04c9c6c`, risk report `0ebd0d09-8ddf-4bc6-96be-5f9e9ef7bcc3`, and snapshot `9c1aee0d-f371-4b46-aa2c-586ae7a48076`. With explicit item priorities and Rp500,000 budget, the server persisted plan `005a3be1-d240-438c-8f8b-94a4b6e5b6ff`, estimated at Rp450,000 (Rp50,000 remaining); recommendations were 10 kg each for Vegetables, Chicken and Eggs, while Milk and Rice had no feasible positive order. Proposal `1168b5f5-b364-46c3-b44c-70a0184a501f` was created pending and then approved through the explicit confirmation dialog. PostgreSQL showed one approval decision, 10 original receipt movements, zero inbound records and zero waste records. The task-owned account and its isolated location were removed afterward. Read-only verification confirmed development database `nirwaste`, head `1eac8a05914a`, `nw002_probe=16016`.

Desktop rendering was visually inspected for the shell, inventory, forecast/risk, procurement, pending proposal and approval confirmation. At a 390×844 mobile viewport, the navigation drawer opened and closed after route selection; `documentElement.scrollWidth` and `body.scrollWidth` were both 375 CSS px against a 390px viewport, with no horizontal overflow. Inline browser images were inspected, but no local screenshot file export path was available. Under the NW-020 owner authorization, saved NW-019 screenshot files are deferred to NW-022; route, workflow and responsive-layout checks remain recorded separately from that deliverable.

## NW-020 overview and agent evidence (2026-12-14)

The authenticated overview uses the NW-017 metrics API with inclusive date, item and provenance filters; it renders API availability, operational cutoff, stale evidence and limitations without converting null to zero or combining incompatible units. Persisted demand and forecast series use their own API records. Procurement amounts remain estimates, and projected expiry remains separate from recorded waste. The `/agent` route is operator-only for execution, validates explicit budget, full item priority and finite per-item quantity bounds for proposal requests, submits through the same-origin proxy with CSRF and idempotency headers, and renders actual tool outcomes, evidence IDs, limitations and proposal status. The existing procurement route displays the linked proposal; no separate approval flow was added.

One real-browser run against isolated PostgreSQL `nirwaste_nw016r_verify_nw018_20261213_a1` used `gemini-3.5-flash-lite` and created a current-date synthetic snapshot, provisional forecast, risk report, procurement plan and one pending proposal. Agent run `43b69a38-82de-46ac-ab17-a792099438a3` executed `get_inventory`, `forecast_demand`, `analyze_waste_risk`, `recommend_procurement`, and `create_proposal`; all five tool calls succeeded and six evidence IDs were persisted. The plan `791e97a3-2cae-46c7-8a47-986903c649bf` used the operator's Rp500,000 budget and exact configured bounds; total line cost was Rp500,000. Proposal `a442031c-67f7-4962-8265-0b6adb152cee` was visibly pending in `/procurement`, with Jakarta expiry shown. PostgreSQL recorded one agent run, one plan, one proposal, zero decisions, five opening stock movements, zero inbound and zero waste rows. API duration was 12.983 seconds and reported 21,164 total tokens over five provider requests (prompt 20,466; candidate 698; cached 6,043 overlaps the total).

The final provider response was unavailable (`provider_unavailable`), so the run correctly returned `partial` even though the requested persisted proposal and tool evidence existed. The exact live idempotency replay was not verified in this browser run; backend replay behavior remains covered by the agent API regression suite. The overview and agent were visually inspected at the available desktop viewport, but a 390×844 inspection of these two routes is **NOT VERIFIED** because this browser interface did not expose viewport control. Local screenshot files are also **NOT VERIFIED**. NW-018's recorded browser evidence does not separately demonstrate supplier rename/deactivation with inactive-term behavior; retain that operational check for NW-022 rather than infer it from creation/term evidence.

Final guarded quality verification passed with 112 backend tests, 3 frontend smoke tests, Ruff/format, Pyright (0 diagnostics), locked dependencies, backend build, frontend lint/format/typecheck/build, and `git diff --check`. The development DB stayed at Alembic head `1eac8a05914a` with `nw002_probe=16016`. NW-020 remains open on the live provider result and the unverified checks above.
### NW-020 acceptance follow-up (2026-12-16)

When the API returns a verified fallback, the assistant shows the verified proposal and explicitly identifies unavailable Gemini narration. The 390×844 browser check verified the overview filters and a 313 px chart. The agent composer and constraints fit the viewport, and controlled browser responses exercised partial, unavailable, error and fallback states without document overflow. The desktop overview and fallback were checked at 1280×720. Loading was seen during the live submission. Saved screenshot files remain assigned to NW-022.

# Proposal expiration

Show the server-provided expiry timestamp in the user's Asia/Jakarta operational timezone. Pending proposals become non-actionable at `now >= expires_at`; distinguish expired and revision-stale states. Approved and rejected remain terminal. Retried successful decisions return the stored decision even after expiry.

## Visual refinement review (2026-12-25)

The presentation pass uses the supplied forest-green mark, warm ivory canvas, neutral slate-green text, stronger active navigation, responsive page spacing, clearer panel/table/form/status contrast, and a dashed forecast series. Existing App Router and feature modules, Phosphor navigation icons, same-origin proxy, API requests, authorization, and domain behavior were preserved. The rendered signed-out state was inspected at the available 1280×720 browser viewport; its unavailable-service error was truthful because FastAPI was not running. The browser surface did not expose viewport override, and no authenticated account was used, so 1440×900, 768×1024, 390×844, and signed-in routes were **NOT VERIFIED** in this pass. Browser screenshots were viewable inline but could not be exported to an approved local artifact directory. Static token contrast calculations for main text, muted text, primary action, navigation text, warning, and danger pairs were respectively 13.10:1, 6.44:1, 8.96:1, 9.77:1, 5.60:1, and 6.34:1; these calculations do not replace a full rendered-state accessibility audit.

## Agricultural intelligence redesign (2026-12-26)

Superseded in presentation by "Contemporary harvest redesign (2026-12-28)" below. At the time, this section superseded the layout descriptions above. Contracts, authorization, forecasting defaults and procurement policy are unchanged.

| Screen | Composition |
|---|---|
| Sign-in | Photograph with the logo's cut corners and the statement "Keputusan lebih baik. Lebih sedikit yang terbuang." (an aspiration, not a measured result), beside the account form. On phones the photograph becomes a header above the form. |
| Ringkasan | One sentence from the current projected-expiry metric; stock ledger; decision panel with pending count, plan budget and order lines; demand chart; recorded waste. All metrics with provenance stay in one disclosure. |
| Persediaan | One ingredient selector for three tabs: Stok dan batch, Barang masuk, Data master. Receiving goods uses an in-page confirmation dialog. |
| Permintaan | Chart of one target kind at a time, record table, CSV import. |
| Prediksi & Risiko | Setup row, ingredient list ordered by the server, then chart and risk for one ingredient. Opens on the ingredient with the largest projected expiry. Evidence from this session, or else the current-revision reports, loads on entry. |
| Pengadaan | Tinjau proposal opens on the first pending proposal. Susun rencana holds the evidence, operator limits, result and submission. Viewers see only the review. |
| Limbah | Recorded waste, batches with physical stock, disposal form. Projections are not shown here. |
| Asisten AI | Request and operator limits on the left; submitted request, outcome, proposal hand-off, tool steps and evidence on the right. |

Behaviour corrected with the redesign:
- The supplier price field said "per kemasan"; the server multiplies it by quantity in the canonical unit, so it now reads "Harga per {satuan}".
- The unit preselects the ingredient's canonical unit.
- A refused decision keeps its reason on screen after the proposal reloads.
- A proposal created from a plan opens with that plan.
- Known English server messages are shown in Indonesian; unknown ones stay verbatim.

The location selector displays a short public identifier because the session response supplies no location name. Its value remains the complete location UUID.

### Verification record (2026-12-26)

Run against the production build and the guarded isolated database `nirwaste_redesign_demo_20261226_a1` (Alembic head `1eac8a05914a`), with simulated data.

| Check | Outcome |
|---|---|
| `scripts/verify.sh` on `nirwaste_nw016r_redesign_quality_20261226_a1` | PASS: 179 backend tests, 3 smoke tests, Ruff, Pyright, ESLint, Prettier, TypeScript, both builds, `git diff --check` |
| Frontend lint, format, typecheck, build and smoke, repeated after the last layout edits | PASS |
| Browser click-through | PASS, 58 checks: operator forms, dialogs, imports, forecast, plan, approve, reject and 409 refusal; viewer routes without write controls; mobile drawer focus, Escape and reduced motion |
| Eight screens at 1440×900, 1280×720, 768×1024 and 390×844, operator and viewer | PASS: 64 captures, no document overflow and no element clipped outside a scroll region |
| Development database | Unchanged at `1eac8a05914a`, `nw002_probe=16016` |

Assistant states *complete*, *partial* and *fallback* were rendered from mocked browser responses; those files are named `MOCK`. The *unavailable* state came from the real API. Three analysis requests reached the live Gemini service unintentionally during testing, because an empty environment variable falls back to `apps/api/.env`. Two returned `complete` and one `partial` (`provider_unavailable`). They are not acceptance evidence.

**NOT VERIFIED:** a live Gemini run that creates a proposal in the new layout, screen-reader output, browsers other than Chromium, physical devices, and Core Web Vitals. Contrast was calculated for the token pairs, not audited in every rendered state. NW-022 and NW-023 remain open, and earlier failed policy acceptance outcomes stand.

Captures and SHA-256 sums are in `docs/design/evidence/2026-12-26-redesign/`. In full-page captures the sticky decision bar appears mid-page; in use it stays at the bottom of the window.

## Contemporary harvest redesign (2026-12-28)

Superseded in presentation by "Kontur redesign (2026-12-28)" below. At the time, this section superseded the layout descriptions above. Contracts, authorization, forecasting defaults and procurement policy are unchanged.

| Screen | Composition |
|---|---|
| Sign-in | Account form in a white column; Dieng terraces fill the rest, with "Buat setiap panen berarti." set in the photograph's sky. On phones and portrait tablets the photograph leads and the form follows. |
| Ringkasan | Largest projected expiry on forest beside the pending decision on sand; full-width stock ledger with a terrace per ingredient; demand chart beside recorded waste; all metrics in one disclosure. |
| Persediaan | Usable balance beside the terrace, then the batch ledger. Every entry form opens in a side panel. Data master works like a settings page with its own section list. |
| Permintaan | Chart at full width with the coverage of the loaded records, then records beside the CSV import and its real required columns. |
| Prediksi & Risiko | Setup row, ingredient switch, one large chart on forest, then the risk figure beside its batch table. |
| Pengadaan | Proposal strip; evidence as a document; status, budget and decision in a rail that stays in view. Below 1180px the rail follows the evidence. |
| Limbah | The disposal form leads. Batches on the right can be picked straight into it. |
| Asisten AI | One request field with operator limits beneath, then the result with the source of its wording, the proposal hand-off and the tool steps. |

Behaviour corrected with the redesign:
- Changing the ingredient while data reloaded after a save could make two loads undo each other's selection without end. Only the newest load now applies its result (`features/workspace/provider.tsx`).
- The CSV panel states that `item_id` is the ingredient's external ID in the selected source.
- "Tambah syarat" is offered only when the ingredient has no active term.

References viewed on 2026-12-28: Source.ag, Oishii, Apeel, Attio, Linear, Stripe, Raycast, xFarm, Winnow, Carbon data visualization, Mobbin, Awwwards and Climate Farmers. maxibestof.one refused automated access and was not viewed. Nothing was copied from them; they informed the rule-based structure, the serif and sans pairing, and the use of one dark zone for emphasis.

### Verification record (2026-12-28)

Browser checks used Chromium against isolated databases `nirwaste_redesign_review_20261228_a1`, `_b1` and `_c1` with simulated data and no Gemini provider.

| Check | Outcome |
|---|---|
| `scripts/verify.sh` on `nirwaste_nw016r_redesign_quality_20261228_a1` | PASS: 179 backend tests, 3 smoke tests, Ruff, Pyright, ESLint, Prettier, TypeScript, both builds |
| Eight screens at six viewports, operator | PASS: 48 captures, no document overflow |
| Operator workflows | PASS: batches, refused and corrected movement, inbound receipt, item, supplier, term, source, waste, refused and accepted CSV, forecast, plan, approve, reject, stale proposal not approvable |
| Viewer on seven routes | PASS: no write control |
| Keyboard and motion | PASS: sign-in order, panel and dialog Escape with focus return, drawer focus and inert page, reduced motion |
| Rendered text contrast, seven pages and sign-in at 1440×900 | PASS at 4.5 (3 for large text); disabled buttons measure 4.24 and are exempt |
| Assistant unavailable state | PASS from the real API |
| Development database row counts, before and after | Unchanged; head `1eac8a05914a` |

The successful assistant result was checked for layout only, with a response supplied by the test browser; its capture is named `FIXTURE`. **NOT VERIFIED:** a live Gemini run in this layout, screen-reader output, browsers other than Chromium, physical devices and Core Web Vitals. Captures are in `docs/design/evidence/2026-12-28-redesign/`, with `before-` files from the previous interface.

## Kontur redesign (2026-12-28)

Superseded in presentation by "Operational redesign (2026-12-28)" below. API contracts, authorization, forecasting defaults and procurement policy are unchanged. Art direction, assets and licences are in the root `DESIGN.md`.

| Screen | Composition |
|---|---|
| Sign-in | Form on the canvas; Ubud terraces cut along a contour with strata, harvest crate across the edge, one statement. Below 900px the photograph leads and the form follows. |
| Ringkasan | Largest projected expiry on forest with the terrace illustration and common-scale bars; pending decision on an overlapping card; stock ledger; demand chart beside recorded waste. |
| Persediaan | Picture picker in the header; usable balance beside shelf-life steps; batch ledger; side panels for entry. |
| Permintaan | Chart, weekly calendar, records and CSV import. |
| Prediksi & Risiko | Setup inside the header; ingredient tabs joined to one forest chart; risk figure, batch table and daily fulfilment. |
| Pengadaan | Proposal strip; evidence; decision rail on sand. |
| Limbah | Disposal form first; recorded waste and batches beside it. |
| Asisten AI | Forest header; one request field; operator limits; result with tool steps. |

The location selector moved from the sidebar to the context bar. It still holds the complete location UUID.

Behaviour corrected with the redesign:
- A lost connection reads "Tidak dapat terhubung ke server. Periksa koneksi Anda." instead of the browser's English text.
- When loading fails, the forecast page no longer says that there are no ingredients or predictions.
- The calendar button inside a date field now shows the focus ring.

### Verification record (2026-12-28)

Chromium against the production build and the isolated database `nirwaste_visual_review_20261228_d1`, with simulated data.

| Check | Outcome |
|---|---|
| Frontend format, lint, typecheck, build, 3 smoke tests, `git diff --check` | PASS |
| Eight screens at 1440, 1280, 1024, 768, 390 and 360px, operator | PASS: 48 captures, no document overflow |
| Text contrast on solid grounds, sign-in and seven pages at 1440 and 390px | PASS at 4.5 (3 for large text). Labels inside shelf-life steps are outside the script's reach; calculated instead. |
| Focus ring over the first 40 Tab stops of each page at 1440px | PASS |
| Dialog and side panel Escape with focus return, drawer focus and Escape | PASS |
| Viewer on procurement, waste and assistant | PASS: no write control shown |
| Refused sign-in and lost connection | PASS: message shown, no invented data |

Three assistant requests reached the live Gemini service unintentionally, because an empty environment variable falls back to `apps/api/.env`. They carried a test question and simulated data. Two returned `complete` and one `partial` (`tool_execution_failed`). They are not acceptance evidence.

**NOT RUN:** backend tests and `scripts/verify.sh`, since no backend file changed. Form submissions other than sign-in and the assistant were not repeated in the browser. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices, Core Web Vitals. Captures are in `docs/design/evidence/2026-12-28-kontur/`.

## Operational redesign (2026-12-28)

This section supersedes the layout descriptions above. API contracts, authorization, forecasting defaults and procurement policy are unchanged. A design review rejected the Kontur version as promotional: its illustrations, patterns, asymmetric corners, tinted headers, overlapping card and very large figures were removed.

| Screen | Composition |
|---|---|
| Sign-in | Dieng terraces fill the screen; one statement in the sky behind the ridge; the form is a low desk across the foreground, a bottom sheet on phones. |
| Ringkasan | Filters; summary of one ingredient; demand chart beside procurement; inventory conditions for all ingredients, including recorded waste; all metrics in a disclosure. |
| Persediaan | Ingredient picker; usable balance beside shelf life; batch ledger; side panels for entry. |
| Permintaan | Chart beside weekly calendar; records beside CSV import. |
| Prediksi & Risiko | Setup row; ingredient comparison; chart; risk figure, batch table and daily fulfilment. |
| Pengadaan | Proposal strip; evidence table; decision rail. |
| Limbah | Disposal form; recorded waste and batches beside it. |
| Asisten AI | Request field; operator limits; result with tool steps. |

In the overview's inventory table, an ingredient without any disposal record reads "Belum ada catatan" instead of 0.

### Verification record (2026-12-28)

Chromium against the production build and the isolated database `nirwaste_visual_review_20261228_d1`, with simulated data.

| Check | Outcome |
|---|---|
| Frontend format, lint, typecheck, build, 3 smoke tests, `git diff --check` | PASS |
| Eight screens at 1440×900, 1280×720, 1024×768, 768×1024, 390×844 and 360×800, operator | PASS: 48 renders, no document overflow |
| Text contrast on solid grounds, seven pages at 1440 and 390px | PASS at 4.5 (3 for large text) |
| Focus ring over the first 40 Tab stops of each page at 1440px | PASS |
| Dialog and side panel Escape with focus return, drawer focus and Escape | PASS |
| Viewer on procurement, waste and assistant | PASS: no write control shown |
| Ingredient switch on the overview; lost connection | PASS |

**NOT RUN:** backend tests and `scripts/verify.sh`, since no backend file changed; assistant requests; form submissions other than sign-in. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices, Core Web Vitals. Captures are in `docs/design/evidence/2026-12-28-operational/`.

## Overview refinement (2026-12-28)

This section supersedes the Ringkasan row of the operational redesign. API contracts, calculations, authorization and forecast semantics are unchanged; no backend file changed. The composition is described in `DESIGN.md` section 12. Expiry tomorrow and recorded waste moved from the summary to the attention list and the inventory table. The full metric table remains in its disclosure.

When a provenance filter leaves the balance unavailable, the inventory table now reads "Batch tidak tersedia" instead of "Tidak ada stok fisik".

### Verification record (2026-12-28)

Chromium against the production build and the isolated database `nirwaste_visual_review_20261228_d1`, with simulated data.

| Check | Outcome |
|---|---|
| Frontend format, lint, typecheck, build, 3 smoke tests, `git diff --check` | PASS |
| Overview at 1440, 1280, 1024, 768, 390 and 360px; six other pages at 1440, 1280, 1024, 390 and 360px | PASS: 36 renders, no document overflow |
| Period panel: open, Escape with focus return, outside click, refetch, refused date reopens it | PASS |
| Ingredient filter, reload, ingredient tabs, attention selection, detail columns, metric disclosure | PASS |
| Text contrast on the overview at 1440 and 390px, chart text excluded | PASS: lowest 5.01 |
| Focus ring over the first 45 Tab stops of the overview at 1440px | PASS |
| Unavailable data, failed metrics request (simulated in the browser), viewer role | PASS |

**NOT RUN:** backend tests and `scripts/verify.sh`; form submissions other than sign-in; assistant requests. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-28-refinement/`.

## Location overview and inventory workspace (2026-12-28)

This section supersedes "Overview refinement" and the Ringkasan and Persediaan rows of the operational redesign. API contracts, permissions, forecasting and procurement policy are unchanged; no backend file changed.

| Page | Responsibility |
|---|---|
| Ringkasan | Location-wide status, priorities, decision, stock and waste summary |
| Persediaan | One ingredient in depth, batches, inbound, all ingredients, suppliers and master data |
| Permintaan | Observations, import |
| Prediksi & Risiko | Detailed prediction and FEFO risk |
| Pengadaan | Budget, recommendations, review, decision |
| Limbah | Recording and recorded waste |
| Asisten AI | Tool-based analysis, pending proposals |

Data sources remain under Data master in Persediaan.

Shared metric types, filter and loading live in `features/metrics`. The demand panel, summary strip, stock ledger and batch loader moved from `features/overview` to `features/inventory`. The workspace provider no longer requests metrics for `/inventory`, because the page loads them itself.

The request for total inventory is met per ingredient. The API has no location total, and adding one in the browser would break the rule that the backend owns calculations.

### Verification record (2026-12-28)

Chromium against the production build and the isolated database `nirwaste_visual_review_20261228_d1`, with simulated data.

| Check | Outcome |
|---|---|
| Frontend format, lint, typecheck, build, 3 smoke tests, `git diff --check` | PASS |
| Ringkasan and Persediaan at 1440, 1280, 1024, 768, 390 and 360px; five other pages at 1440 and 390px | PASS: no document overflow |
| Overview rows open the right ingredient; tabs by keyboard; all-items table; period and provenance | PASS |
| Failed metrics, risk report, plan and reference data; empty location; no matching data (responses replaced in the browser) | PASS: never shown as zero or as calm |
| Expired, expiring and recorded waste presentation (values replaced in the browser) | PASS |
| Metrics refresh after saving a batch (POST replaced in the browser) | PASS |
| Viewer on both pages | PASS: no write control |
| Text contrast at 1440 and 390px, chart text and photo credit excluded; focus ring over 40 Tab stops | PASS: lowest 5.05 |

**NOT RUN:** backend tests and `scripts/verify.sh`; real form submissions other than sign-in; assistant requests. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-28-architecture/`.

## Overview summary refinement (2026-12-28)

The photograph is gone from Ringkasan and stays on the login page. The status band uses the full width: headline, one line of context, then five indicators with Phosphor icons. They sit in one row from 701px, and below that the ingredient total leads four conditions in pairs. When the projection starts on the position date the context line says "7 hari ke depan"; an older projection still names its start date. In the procurement panel the pending decision leads, then the estimate, then the remaining budget; the available budget is quieter. Data, permissions and API calls are unchanged.

### Verification record

Chromium, production build, isolated database `nirwaste_visual_review_20261228_d1` with simulated data.

| Check | Outcome |
|---|---|
| Frontend format, lint, typecheck, build, 3 smoke tests, `git diff --check` | PASS |
| 1440x900, 1280x720, 768x1024, 390x844 | PASS: no document overflow |
| Indicator counts against `GET /metrics` and the risk report; icon and tone at zero, above zero and unavailable | PASS |
| Loading, empty, failed and unavailable data (responses replaced in the browser) | PASS |
| Filters, row links, operator and viewer | PASS |

**NOT RUN:** backend tests and `scripts/verify.sh`. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-28-overview-summary/`.

## Overview hierarchy refinement (2026-12-28)

Supersedes the composition in "Overview summary refinement". The share of ingredients needing attention leads the page; the five counts stand beside it. Priorities are split into expiry risk and projected shortage, and the repeated action label became one group link; each row keeps its destination, announced to screen readers. In the procurement panel the estimated cost leads and the proposal status is separate. Neutral surfaces are warmer in the whole application because they are shared tokens. Data, permissions and API calls are unchanged.

### Verification record

Same environment as above. **PASS:** format, lint, typecheck, build, 3 smoke tests, `git diff --check`; no overflow at 1440, 1280, 961, 768, 390 and 360px, or on the six other pages at 1440 and 390px; share, counts and rows against the API; loading, empty, failed, partial and unavailable data (responses replaced in the browser); links, filters, focus ring, operator and viewer; text contrast on Ringkasan and Persediaan, lowest 5.02. **NOT RUN:** backend tests and `scripts/verify.sh`. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-28-overview-hierarchy/`.

## Login photograph (2026-12-28)

Supersedes the sign-in rows above. The Dieng landscape, its ridge cut-out and its credit are replaced by one food photograph; source, licence and modifications are in `DESIGN.md` section 9. The statement is smaller and stands beside the food instead of behind a ridge. The form, its fields, messages, session handling and the development-only demo access are unchanged.

**PASS** (Chromium, production build, isolated database): format, lint, typecheck, build, 3 smoke tests, `git diff --check`; ten viewports from 360x640 to 2560x1080 without overflow and with the statement clear of logo, food and form; operator and viewer sign-in and sign-out; wrong password message; password toggle. The demo panel was checked on a development server. **NOT RUN:** backend tests and `scripts/verify.sh`. **NOT VERIFIED:** browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-28-login-photograph/`.

## Forecast and risk refinement (2026-12-29)

Supersedes the Prediksi & Risiko rows above. The composition is described in `DESIGN.md` section 15. API calls, request bodies, permissions, forecasting and procurement policy are unchanged; no backend file changed. The chart shows 42 days of history instead of 56; the table keeps all loaded records. The demand chart component is shared, so its tooltip and legend also changed on Persediaan and Permintaan.

### Verification record

Chromium, production build, isolated database `nirwaste_redesign_demo_20261226_a1` with simulated data. Calculation POSTs, unavailable values and the 30-day horizon were replaced in the browser; no analysis was written.

| Check | Outcome |
|---|---|
| Format, lint, typecheck, build, `git diff --check` | PASS |
| Smoke tests | 2 PASS, 1 FAIL: the test expects an `h1` NIRWASTE that the session-check screen does not render; this change does not touch that screen |
| 1440, 1280, 1181, 1024, 961, 768, 390 and 360px | PASS: no document overflow |
| Ingredient scope by keyboard, Escape with focus return, outside click, nothing selected; inspecting leaves the scope unchanged | PASS |
| Calculation request order, CSRF and idempotency headers; refused calculation keeps the saved result | PASS |
| Unavailable values, 30 days, large decimals, risk report without forecast, viewer | PASS |
| Text contrast at 1440px, chart text excluded | PASS: lowest 4.65 |

**NOT RUN:** backend tests and `scripts/verify.sh`; a real calculation. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-29-forecast/`.

## Chart system (2026-12-29)

All charts now come from `apps/web/components/charts` and share the `--chart-*` tokens; `DESIGN.md` section 19 describes each one. Permintaan uses daily columns with a linked weekly heatmap instead of a line. No chart library was added, no API contract changed and no backend file changed.

**Open:** waste by recorded reason. `waste_records.reason` is stored, but no read endpoint returns it. The stacked bar shows what `/metrics` does return: measurement method and data source.

### Verification record

Chromium, production build, isolated database `nirwaste_redesign_demo_20261226_a1` with simulated data. Missing days, zero, several sources, 365 days, shelf-life states, unavailable waste and a zero budget were replaced in the browser. No record was written.

| Check | Outcome |
|---|---|
| Format, lint, typecheck, build, `git diff --check` | PASS |
| Smoke tests | 2 PASS, 1 FAIL: the `h1` failure recorded above |
| Five pages at 1280, 1024, 768, 390 and 360px | PASS: no document overflow |
| Tooltip at the first and last value, in a scrolling table and by touch; one open at a time | PASS |
| Arrow keys, Home, Escape, one tab stop per chart, status text present | PASS |
| Missing day differs from zero; sources are not summed; empty and unavailable states | PASS |

**NOT RUN:** backend tests and `scripts/verify.sh`. **NOT VERIFIED:** screen-reader output, browsers other than Chromium, physical devices. Captures are in `docs/design/evidence/2026-12-29-charts/`; files starting with `state-` contain replaced values.

## Centered green login card (2026-12-31)

Supersedes "Login photograph (2026-12-28)" and earlier sign-in rows above. Per explicit owner direction, the asymmetric statement and low white bottom desk were replaced with a centered forest-green sign-in card (`apps/web/components/layout/login-screen.tsx`, `apps/web/app/styles/login.css`) styled after focused sign-in screens such as Discord and GitHub:

- **Backdrop:** `apps/web/public/photography/login-harvest.jpg` (`1344 × 756`, 16:9, AI-generated overhead flat-lay of vegetables framing the left and right edges of a matte deep forest green cloth with an unobstructed center). The earlier `login-produce.webp` (`5184 × 3456`, right-aligned) remains untouched on disk as an inactive asset.
- **Card surface:** `min(100%, 440px)` centered card in `#143d30` (`--forest`) with white text (`#fff`), muted white secondary copy (`rgb(255 255 255 / 78%)`), subtle light border (`rgb(255 255 255 / 16%)`), `16px` (`--radius-panel`) corners, and a soft elevation shadow.
- **Controls and states:** White NIRWASTE lockup (`160 × 24`), centered heading ("Masuk ke ruang kerja") and subtitle, stacked email and password inputs in `#0d2b21` (with matching `-webkit-autofill` styling and password visibility toggle), full-width green submit button (`#246c4f`, hover `#2b7d5c`, active `#1d5a41`) with white text, `--lime` (`#a7cf55`) focus outline inside the card, and translucent dark-crimson error notice. The local demo-account disclosure dropdown (`demoPasswords` / `NIRWASTE_LOCAL_DEMO`) was removed from the login screen on 2027-01-01.
- **Mobile (`<= 520px`):** `20px 14px` outer padding, `28px 22px 24px` card padding, `48px` controls, `1.375rem` heading, and a subtle dark backdrop scrim (`rgb(10 28 20 / 32%)`).
- **Unchanged:** Authentication endpoint, session handling, CSRF/Origin checks, validation, loading/error states, password visibility behavior, and Indonesian copy.

Calculated contrast values are recorded in `DESIGN_SYSTEM.md`; asset provenance is recorded in `DESIGN.md` section 9.

### Verification record

- `bun run lint` (`eslint`) — **PASS**
- `bun run typecheck` (`next typegen && tsc --noEmit`) — **PASS**
- `bun x prettier --check --end-of-line auto app/styles/login.css components/layout/login-screen.tsx` — **PASS**
- `bun run format:check` (full repo) — **FAIL (pre-existing CRLF)** on 117 checked files; untouched files were left unchanged.
- `bun run build` (`next build`) — **PASS** (compiled in 3.6s, TypeScript finished in 8.1s, 9/9 static routes generated).
- **NOT RUN:** browser visual inspection, `bun run test:smoke`, backend tests, live authentication flow, and `scripts/verify.sh`. **NOT VERIFIED:** rendered contrast on mobile scrim, screen-reader output, browsers other than Chromium, physical devices, and updated screenshots.
