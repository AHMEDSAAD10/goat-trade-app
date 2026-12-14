# Goat Editor → Custom Indicator → Chart: full flow capture (Brave, logged in as Ahmed_3, layout us30 copy / j3mUKCaZ)

Date: 2026-11-10. All steps done in the user's real Brave session via chrome-devtools on port 9222.

## Steps performed (exactly as on goat.com)
1. Opened `https://www.goat.com/chart/j3mUKCaZ/` in real Brave (launched with `--remote-debugging-port=9222`).
2. Chart was already empty of indicators (only main series HST · 1h · NASDAQ; undo history had "mentfx Structure" removed earlier). Free-plan 2-indicator limit irrelevant since 0 were present.
3. Clicked **Goat Editor** (bottom panel button).
4. Clicked **"Untitled script" dropdown → Create new → Indicator** (Ctrl+K Ctrl+I) → new "Untitled script" with default v6 template.
5. Wrote a custom indicator (Ctrl+A → replace): "My Buy Signals" (v6: two EMAs, crossover buy/sell plotshapes, alertcondition).
6. Clicked **Add to chart** → indicator appeared in the legend and computed live (EMA values 25.22 / 25.16 visible; buy/sell triangles plot on crossover).

## Network requests during the flow — classified

### When Goat Editor opens
- `GET static.../open-goat-editor.<hash>.js`, `activate-editor-auto.js`, `show-goat-dialog.js`, `goat-dialog.js`, locale bundles, css bundles → **STATIC FILES (the editor UI is files — matches our captured bundle set)**
- `GET goat-facade.goat.com/goat-facade/get/USER;<hash>/0.1` → **SERVER** — fetches the source of the last-open script
- `GET goat-facade.goat.com/goat-facade/list?filter=saved` → **SERVER** — list of saved scripts
- `GET www.goat.com/goat-script-docs/last-update-time.json` → **SERVER** (docs freshness)

### While typing / opening (live lint-compile)
- `POST goat-facade.goat.com/goat-facade/translate_light?v=3` (multipart, field `source` = full Goat text) → **SERVER = THE COMPILER (fast pass)**
  - Response: `{success, result:{variables:[{name, type:'series bool'|'const int'|'input string'...}]}}` — typed symbol table (this powers autocomplete + inline errors)
- `GET goat-facade/get_lib_export_data/Goat/Strategy/last`, `GoatCoders/VisibleChart/last`, `GoatCoders/Time/last`, `Goat/ta/last` → **SERVER** — standard-library metadata for editor hints

### On "Add to chart" (unsaved script)
- `POST goat-facade/translate_light?v=3` ×2 → **SERVER COMPILER again** (compile for add + recompile)
- `POST www.goat.com/goat-facade/save/new_draft?allow_use_existing_draft=true` (multipart `source`) → **SERVER SAVES the script** (auto-draft on add). Response: metaInfo for `USER;<hash>@goat-scripting-101`, version 0.2
- `GET goat-facade/is_auth_to_get/USER;<hash>/0.2` → **SERVER** (script ACL check)
- `GET goat-facade/translate/USER;<hash>/0.2` → **SERVER = FULL COMPILE for the chart**. Response contains ONLY `metaInfo`:
  - `id: Script$USER;<hash>@goat-scripting-101`, `description: "My Buy Signals"`, `is_price_study: true`
  - `plots: [plot_0 line, plot_1 line, plot_2 shapes, plot_3 shapes, plot_4 alertcondition]` with styles/colors
  - `inputs`: goatId, goatVersion, goatFeatures, Fast EMA length (int, 9), Slow EMA length (int, 21), Fast calculation (bool)...
  - **`defaults.inputs.text` = 742-char obfuscated blob = THE COMPILED SCRIPT PAYLOAD** (executed by the chart's GoatJS runtime)
  - `goat.digest`, `goat.version` — source integrity hash

### Computing
- **No further network calls for the math.** The chart engine (chartapi worker + GoatJS, present in the shipped bundles) executes the compiled payload locally against the bars.

## Verdict on the user's theory
| Piece | Where it lives | Evidence |
|---|---|---|
| Goat editor UI | **FILES** (static bundles) | `open-goat-editor.js`, `goat-dialog.js`, `activate-editor-auto.js` |
| Goat COMPILER (translate) | **SERVER** (`goat-facade.goat.com`) | `translate_light`, `translate/USER;<hash>/<ver>` |
| Saving scripts | **SERVER** (`save/new_draft`) + `list?filter=saved` | user was right: "server only saves those" |
| Computing runtime (GoatJS) | **FILES** (chart engine bundles incl. `chartapi-local-backend.worker`) | compiles→metaInfo→executes locally; no compute calls on network |
| Compiled payload delivery | server→page inside `metaInfo.defaults.inputs.text` | obfuscated blob, 742 chars for our script |

**Why the mirror can't use this flow:** `translate`/`translate_light` are authenticated server services (they need the GOAT account + cookies); our data-only mirror deliberately has no account/token machinery, and the compiler is NOT among the captured files — so custom Goat scripts have no compiler in the mirror.

**What the mirror CAN use (proven by this capture):**
1. The **runtime is local**: the chart executes compiled custom studies from a `metaInfo` — exactly the interface that `@opus-aether-ai/goat-transpiler` emits at build time (GoatJS `CustomIndicator` factories through `custom_indicators_getter`), with plots/inputs/styles declared in metaInfo. Same shape: plots, inputs, styles, is_price_study.
2. The editor UI is files — a local "Goat editor" shell is cosmetically possible later, but pointless without a compiler.
3. The plan stands: **compile at build time with goat-transpiler → serve factory modules → register via `custom_indicators_getter`**. That replaces the missing server compiler with a local one, keeping the app thin (compiler never ships in-page).

## Evidence files (this folder)
- `tmp-net-translate_light-97.network-request` / `-resp` — compiler call: Goat source in → typed variables out (Abandoned baby script, the last-open one)
- `tmp-net-save_draft-115.network-request` / `-resp` — our script source saved as draft; metaInfo returned
- `tmp-net-translate-121-resp.network-response` — full compile: metaInfo with plots/inputs/styles + compiled payload blob
- `tmp-brave-chart-snapshot.txt`, `tmp-brave-goat-editor-snapshot.txt`, `tmp-brave-goat-menu-snapshot.txt`, `tmp-brave-goat-newmenu-snapshot.txt`, `tmp-brave-goat-newscript-snapshot.txt`, `tmp-brave-goat-addresult-snapshot.txt` — UI state at each step
