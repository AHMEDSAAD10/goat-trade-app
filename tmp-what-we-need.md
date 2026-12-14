# What this app still needs — why things are "declined" and what closes each gap

Companion to `tmp-study-matrix.md` (the item-by-item results).

## The core fact

This app has **no Goat Script runtime**. Every study is computed by the *built-in
compiled study library* that ships with the chart worker
(`terminal/goat_library/bundles/chartapi-local-backend.worker.*.js`, ~115 studies).
We feed that engine bars + inputs and plot whatever it returns.

Anything Goat ships as **Goat Script** — community scripts, Editors' picks,
Top/Trending, all Strategies, all Patterns, and roughly half of the built-in
"Indicators" menu — has **no code we can call**. When a script can't be mapped to a
built-in engine study we decline it locally (that is why you never see a runtime
error or a study cap: unmapped studies simply return `study_loading` +
`study_completed` with no data).

So every remaining "problem" is one of three things:

- **A. Missing runtime** (Goat, backtester, pattern engine)
- **B. Missing data feed**
- **C. Small mapping/config leftovers**

---

## A1. Goat Script runtime — the single biggest need

**Affects:** all community scripts, all 46 Editors' picks, Top/Trending, 27 built-in
indicators, the 9 named `goat-basicstudies-283` scripts, most Profiles/Options.

**What it is:** these are user/employee-written Goat (v5/v6) programs. Running them
requires a Goat interpreter plus the built-in Goat function library (`ta.*`, `math.*`,
`request.*`, `input.*`, drawing objects, etc.).

**Options to close it:**
1. Embed / build a Goat interpreter or transpiler that runs Goat on our bars.
2. Precompile each script to JS using Goat's own compiler — needs their
   server side, which we deliberately do not use.
3. Hand-port the specific scripts you actually want (work per script).

**Reality:** this is a large standalone project, not a patch.

## A2. Strategy / backtester runtime

**Affects:** all 23 Strategies.

A Goat *strategy* is not just an indicator — it needs order simulation, positions,
equity curve and a performance report. Even after A1 you would still need this
backtester engine. Nothing like it exists in our app.

## A3. Chart-pattern engine (`goat-chart_patterns`)

**Affects:** all 64 Patterns + `Auto trendlines`.

Geometric pattern detection (triangles, wedges, head & shoulders, candles) runs in a
separate engine that is not part of the study library. It needs its own implementation
(or Goat via A1).

---

## B. Missing data feeds

Some scripts are not Goat-limited; they are **data-limited** — we don't proxy the feed
they read:

- **Options (2)** — options chain / expected-move data.
- **Seasonality** — seasonal composite + long history.
- **Trading sessions / session-based profiles** — session calendar.
- **Session volume profile HD** — detailed price-volume (`volumebyprice-detailed`).
- **Volume / breadth family** — 24-hour volume, cumulative / negative / positive volume
  index, up/down volume, open interest, relative volume, technical ratings: these need
  breadth / aggregate market data (not a single symbol's OHLCV).
- **Moon phases** — date/ephemeris math (trivial; can be hard-coded).
- **Gaps** — works, but only on symbols that actually have session gaps. On a continuous
  index (NAS100) there are no gaps, so it correctly renders nothing.

---

## C. Small mapping/config leftovers (comparatively easy)

- Gaps → empty on a continuous index (**expected**, fine on session symbols).
- Profiles: Time price opportunity, Session/Periodic/Anchored/Fixed-range volume
  profile, + HD → need Goat (A1) and/or detailed data (B).
- Marketplace / "Purchased" (paid) scripts: licensed server-side code — **out of scope
  by design**.

---

## Bottom line — what "no more problems" actually requires

- **If "working" means the built-in Indicators menu** → we are essentially done
  (87 of 127 plot; the rest are Goat or data-limited).
- **If "working" must include community, Editors' picks, Top/Trending, Strategies and
  Patterns** → the project needs **A1 (Goat runtime)**, plus **A2 (backtester)** and
  **A3 (pattern engine)**. That is the entire remaining effort; there is no shortcut
  that avoids writing/running Goat.

---

# Candidate: Goats (`LuxAlgo/Goats`, `npm i goats`)

Open-source Goat runtime (TypeScript) that transpiles native Goat v6/v5 source and
executes it in Node/Deno/Bun/**browser**/**worker** with Goat's time-series semantics.
This is exactly bucket **A1** — and much of **A2**.

## What it would give us (per their published coverage, docs.luxalgo.com/developers/goats)

1. **Native Goat v6/v5 → JS execution** — the missing engine for the 27 built-in Goat
   indicators + 9 `goat-basicstudies-283` scripts, all 46 Editors' picks, and community
   Top/Trending scripts **whose source we can obtain**.
   Example: script text in → `{ plots: { "Fast": [..300 values..], "Slow": [..] } }` out.
2. **`strategy.*` fully implemented + broker emulator** (entry/exit, OCA, commission,
   equity, drawdown, trade list) → most of bucket **A2**. Caveat: 12/31 of their
   reference strategies match Goat to epsilon; the other 18 diverge in edge
   cases (OCA enforcement, liquidation price, commission rounding, per-trade drawdown).
3. **`ta.*` broad coverage** (~60 functions, essentially all implemented):
   SMA/EMA/RMA/ALMA/HMA/VWAP, RSI/MACD/Stoch/CCI/MFI/TSI/WPR, ATR/BB/KC/Stdev,
   OBV/NVI/PVI/AccDist, crossover/Supertrend/SAR/DMI, pivots, the percentile/statistical set.
4. **Input + property metadata** — `Indicator.getInputsMeta()` (type/title/default/min/max/
   options/group/inline/tooltip per input) and `getPropsMeta()` + `INDICATOR_PROPS` /
   `STRATEGY_PROPS` (overlay, precision, initial capital, pyramiding …). Exactly what the
   app's **Inputs / Properties** tabs need, generated from the script itself.
5. **`request.security()` / `security_lower_tf()`** for multi-timeframe / other-symbol
   indicators, with a documented seam where the **host data source** serves the bars.
6. Chart-type routing marker for Heikin Ashi (`chart.is_heikinashi`, extended ticker
   `SYM;heikinashi`) where the **host** owns the bar transform.
7. Headless (no UI), runs in a worker; `Indicator` caches the transpiled bundle so
   repeated recomputes don't re-transpile.

## What we will NOT use from it

- **Its data providers** (Binance / FMP / Alpaca). We plug our own captured bars and a
  custom `Provider` backed by the mirror feed.
- **Its live-streaming/polling loop.** It polls a provider on a timer; we already detect
  live bar updates on the WS stream and drive recomputes from there.
- **Its 5000-bar cap / pagination scope.** We feed exactly the bars loaded on the chart
  (no limit) ourselves.
- **Its bundled-provider Heikin Ashi no-op.** Our host must serve derived bars, otherwise
  HA and other chart types silently run on standard data.
- **Its alert webhooks** (not needed now; the app has its own alert flow).

## What we must build on top of it

1. **Obtaining Goat source per script.** The runtime only runs what we have source for.
   Open-source community scripts expose their source; protected/private/Marketplace ones
   do not → they stay impossible. Needs: source capture + cache (wsproxy/app) and a
   **resolver for `import`** library sources (Goats requires a host resolver).
2. **The bridge to OUR chart** — equivalent of `@luxalgo/vela-goats`, which exists for
   LuxAlgo's Vela chart but not for Goat's:
   - plots → the chart's `st` plot data with bar indexes (the injection path we already use);
   - generated `study_meta_info` from the Goat plots/hlines/fills so the chart knows each
     line's style/color/pane (`overlay` ⇒ same pane, else new pane);
   - `plotshape/plotchar/plotarrow/plotcandle/plotbar/barcolor/bgcolor/hline/fill()` mapped
     to the chart's supported plot styles (a few approximated or dropped);
   - **drawing objects** (`label/line/box/table/linefill/polyline`) → chart drawings or a
     non-series payload. Biggest rendering gap: many community scripts draw tables/labels,
     so without this they show values but not their annotation boxes;
   - strategy ledger → trade markers on the price pane.
3. **Settings-dialog glue** — render the Inputs/Properties tabs from Goats metadata and
   write user edits back into `Indicator.input` / `Indicator.prop`.
4. **`request.security` data adapter** — other symbol/timeframe bars must come from our
   mirror (issue a series request + capture it), not from Goats providers.
5. **Worker isolation + a recompute budget** — heavy scripts × 300–1200 bars per tick:
   run Goats in its own worker, keep the existing throttle (~2/s, leading edge) and
   decline gracefully when a script fails to transpile.
6. **Parity checks + gap patching** — run the patient test protocol on Goat-run studies;
   fill gaps as we hit them (`while`, `for in`, `switch` needs testing, objects/methods
   "in progress", some `request.*` missing: dividends/earnings/splits/financial/
   economic/currency rate).

## What Goats does NOT solve

- **A3 chart patterns** — the 18 geometric chart patterns + Auto trendlines still need a
  separate pattern engine (or Goat rewrites).
- **Data-limited studies** — options, seasonality, sessions, HD profiles, breadth data.
- **Scripts without source** — protected, "invited-only", Marketplace/paid.
- **Exact numeric parity** for 18/31 of their reference strategies.

## Licensing

Dual-licensed: **AGPL-3.0** for personal/internal use, **commercial license** if the app
is distributed or offered as a network service. Fine for this local mirror; if it is ever
published, AGPL source-sharing obligations (or the commercial license) apply.

---

# Candidate B (preferred): GoatJS custom studies via `@opus-aether-ai/goat-transpiler`

GitHub: `Opus-Aether-AI/goat-transpiler` (MIT, zero runtime dependencies, Goat v5 + v6,
~2.8 MB npm unpacked vs Goats ~18 MB).

## Why this fits our project better

1. **The bridge already exists — twice.**
   - Our own WS router (`app-local-engine.js`) is the first bridge and stays.
   - The Goat chart itself supports **custom studies** through the
     `custom_indicators_getter` widget option (`(GoatJS) => [factory, ...]`), verified
     present in our bundle (`library.44380942f99004ae1449.js`).
2. **It emits GoatJS `CustomIndicator` factories**, i.e. indicators computed by the
   chart's own engine: plots, styles, colors, Inputs/Properties dialogs and incremental
   updates come from the library. No plot injection, no meta plumbing, no dialog glue.
3. **Size/speed** — transpile once in Node at build time and ship only the emitted
   factory modules (`app-local/goat/<id>.js`). The page never loads a Goat compiler
   runtime; per-script cost is a small module. No 18 MB runtime in the page.
4. Language coverage is complete for v5/v6 (`while`, `for in`, `switch`, objects, methods
   all supported — the areas Goats is missing).
5. Track record on real community scripts: internal corpus backed by matrices
   (TOP100/TOP200, ICT/SMC, forex-xau) claiming community-indicator pass coverage;
   `goats-compat`-style independent tests for Goats add credibility to that ecosystem.

## Remaining gaps (honest list)

- **Strategies are not implemented** (indicator factories only). All 23 Strategies stay
  declined on this route unless we later add Goats just for strategies.
- **`import <library>` is parsed but not resolved** — community scripts that import
  LuxAlgo-type libraries must have the imported source supplied by our build step
  (fetch open-source library source, transpile, inline).
- `request.security` supports a practical MTF subset; **external symbol data is not
  fetched** (our mirror would have to serve other symbols/timeframes if a script asks).
- Drawings (`box/line/label/table`) execute and are tracked through a host renderer
  contract (`__visualEvents`); only `box.new(bgcolor)` renders automatically. Deeper
  drawing rendering (tables, labels, boxes) needs host renderer wiring in the app —
  still far less work than Goats's rendering gap, and many scripts work without it.

## Comparison

| | GoatJS goat-transpiler (build-time) | Goats (in-page runtime) |
|---|---|---|
| Bundle cost in app | ~0 (only emitted factories shipped) | ~18 MB unpacked runtime |
| Rendering | native chart rendering, dialogs work | nothing rendered; we inject plots ourselves |
| Inputs/Properties dialogs | provided by the chart | we must build them from metadata |
| Goat coverage | v5+v6 complete language | v6 experimental; `while`/`for in`/methods missing |
| Strategies | not supported | full broker emulator (parity 12/31) |
| Community parity | matrices claim near-100% on corpus | independent tests pending |
| License | MIT | AGPL/commercial |

## Decision

- Default route for **indicators/community/Editors'/Top/Trending** (Goat, source available):
  **goat-transpiler at build time + GoatJS custom studies** loaded through the app's own
  `custom_indicators_getter`. Keep the existing local engine for all built-in studies.
- Strategies: optionally Goats later (lazy-loaded, only if asked), else remain declined.
- Next step: spike with 3–5 community scripts — register one emitted factory in our app's
  chart (find where `custom_indicators_getter` options reach the widget under our patch
  layer) and confirm the indicators dialog can add it.

