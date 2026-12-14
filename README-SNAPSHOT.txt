SNAPSHOT — goat-app-mirror-dataonly
=================================

Created: 2026-11-29
Source : C:\Users\Trading\Documents\Default Project\_captures\goat-app-mirror-dataonly
This copy: C:\Users\Trading\Documents\Default Project\_snapshots\goat-app-mirror-dataonly-copy-2026-11-29

Why it exists
-------------
Frozen checkpoint of the build that is running right now, taken before any
changes. 6435 files, 0.61 GB, byte-identical count and size to the source at
copy time. The source tree was not modified.

What is in here
---------------
- serve.js         static app server (original runs on :8288)
- wsproxy.js       Goat data socket proxy (original runs on :8290)
- inv-feed.js      investing.com feed adapter for the chart data socket
- inv-provider.js  investing.com REST transport + search
- patches.js, store.js, symbols-api.js, goat-local.js, goat-pub.js, goat-v4.js
- data/            layouts.json, settings.json, cloud.db (+ -wal, -shm), chartStorage.json
- test-inv-feed.js 17 tests, all passing (mock transport, so they pass even
                   while the live investing.com endpoint is challenged)

Known state at copy time
-----------------------
investing.com search returns ZERO rows. Not a code fault. As of 2026-11-29
endpoints.investing.com answers Cloudflare "Just a moment..." 403 to:
  - curl with Chrome User-Agent (the transport in inv-provider.js)
  - curl with full browser headers
  - a real Chromium top-level navigation
On 2026-11-22 the User-Agent trick returned 200, so the block is newer than
the code. Leave inv-provider.js as it is; it should work again when the
challenge relaxes or on a different network.

The merge is already correct: serve.js INV_INSERT_AT = 10 and
INV_MAX_ROWS = 10, so investing rows appear in result slots 10-19 once the
provider answers.

How to run THIS COPY (do not collide with the live one)
------------------------------------------------------
The live build owns 8288 and 8290. Run the copy on 8289 and 8291:

Window 1:
  cd "C:\Users\Trading\Documents\Default Project\_snapshots\goat-app-mirror-dataonly-copy-2026-11-29"
  set PORT=8289
  set WS_PROXY=127.0.0.1:8291
  node serve.js

Window 2:
  cd "C:\Users\Trading\Documents\Default Project\_snapshots\goat-app-mirror-dataonly-copy-2026-11-29"
  set PORT=8291
  set SERVE_PORT=8289
  node wsproxy.js

Then open http://127.0.0.1:8289/chart/j3mUKCaZ/

Goat engine swap (2026-11-29, copy only)
----------------------------------------
This copy no longer runs Goats. It runs goat-engine v0.8.0 instead, behind a
Goats-compatible facade, so nothing else in the app had to change.

What changed (three files + two new ones):
- goat-engine\               goat-engine v0.8.0 source (added). Its own suite
                             is 352/352 green; harness gates: corpus 160/162,
                             invariant 157/157 bit-identical, v6/v9/strategy
                             0 failures, perf worst 1.01 ms PASS.
- app-local\goats\goat-engine.browser.js   esbuild IIFE bundle of the engine,
                             global self.GoatEngineLib (450 KB, added).
- app-local\goats\goat-engine-facade.js    the swap: exposes Goats's exact
                             surface (Goats/Indicator/run/stream/inputs) on
                             top of v8 and converts v8 outputs into the
                             Goats plot/drawing channel shapes the worker and
                             goat-local.js already consume (added).
- app-local\goats\goats.worker.js   lines 12-18 only: importScripts the
                             engine bundle + facade, then
                             self.GoatsLib = self.createGoatEngineFacade(self.GoatEngineLib).
- goat-local.js              goats(root) now requires the facade plus
                             goat-engine\index.js (Node 26 require(ESM)). The
                             server-side buildMetainfo path runs on v8.

Revert: restore goats.worker.js and goat-local.js from the original tree and
delete goat-engine\ + the two app-local\goats\goat-engine*.js files. The old
Goats bundle app-local\goats\goats.min.browser.js is deliberately kept
unmodified as the rollback artifact.

Behaviour notes:
- v8 enforces Goat's FIFO drawing caps (50 labels/lines/boxes, 5
  tables); the old Goats kept every drawing. Only affects scripts that exceed
  50 drawings.
- auto-fib-extension compiles and runs on v8 (3 channels). The earlier
  "Unexpected token '->'" note is obsolete: the parser now accepts Goat's
  comma-separated statements (a = input.int(7), b = input.int(14)).
- open-interest is the one script that cannot run in the harness: it needs an
  Open Interest feed for the LOCAL symbol. Data limit, not an engine defect.

Engine defects fixed during the swap (each pinned by its own reference check):
- math.sum was a stateless stub returning its input; it now aliases ta.sum
  (rolling window sum). stdlib.js.
- ta.tsi ignored its source and used the wrong EMA nesting; Goat form
  ta.tsi(source, short, long) is now correct and the legacy 2-arg form still
  works. ta.js.
- ta.swma weights were a 1,2,3,4 ramp; Goat's SWMA is symmetric
  1,2,2,1 / 6. This is what made RVGI diverge. ta.js.
- ta.nvi / ta.pvi were seeded at 1000; the index is 1-based (Goat's
  own scripts plot ta.pvi * 1000). ta.js.
- generic input(<series>) and named input(title=..., defval=ohlc4) now route
  to input.source by series name, and mixed positional/named argument lists
  resolve defval correctly. Without this, Bollinger/EMA/Envelope/Keltner/CCI/
  TSI/TWAP/VWAP froze at bar 0. compile.js.
- a ta.* call inside a user function kept one shared state per function body,
  so f(x) and f(y) returned the same series (TSI collapsed to 100). State is
  now keyed by call path, with pseudo slots allocated above prog.nSites.
  runtime.js + compile.js.

Heavy stress (node --expose-gc heavy-swap-node.cjs, 3000 bars)
-------------------------------------------------------------
VERDICT: PASS, exit 0, 74 s wall.
- corpus: 161 ok, 1 fail (open-interest data), 162 total.
- streaming == one-shot, every runnable script: 161 / 161 bit-identical.
- tick storm: 800 bars x 8 ticks = 800 events in 12.5 s (64 events/s),
  settled with zero diffs.
- throughput: 500 bars 31k/s, 2000 17k/s, 5000 7.4k/s, 20000 1.3k/s.
- old-Goats parity on all 162: match 113, diff 30, skipped 19.
  All 30 diffs are attributed in the harness ACCEPTED map and the run fails
  on any diff that is not: request.security without a secondary symbol (3),
  old Goats defects (HMA empty, ta.tsi missing x100 -> 2 SMI scripts, VWAP
  wrong vs reference math), auto channel numbering (10 scripts), warmup
  length conventions (12 scripts), volatility-stop ATR-seed drift 0.76% at
  3000 bars, rsi-divergence drawing caps.
- memory: rss 49 -> 345 MB, heapUsed 7 -> 21 MB.

Test: node test-goat-engine-swap.js  ->  32 passed, 0 failed (loads the real
worker in a fake scope and drives compute, drawings/wire, stream sweep, live
tick, and a 121-bar restart sweep).
Live browser check on http://127.0.0.1:8289: Bollinger basis 106.0919977489
vs reference 106.09199774889714 (diff 2.9e-12), RSI 45.41, CHOP 55.16,
RVGI 0.0519, TSI -13.59, no console errors.

Restore (replace the live tree with this snapshot)
-------------------------------------------------
Robocopy back, or copy this folder over the source path. Stop serve.js and
wsproxy.js first: an open cloud.db / cloud.db-wal can be copied inconsistently
while the server is writing.