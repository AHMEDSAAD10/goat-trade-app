# Study test matrix — full app sweep (data-source-only mirror)

Protocol: add via dialog row -> wait for the engine result to be terminal (done/empty/declined)
AND for plotted values to cover the loaded bar range and stop changing -> only then remove.
No instant add/remove. Chart: 5m CAPITALCOM:NAS100, ~1200 bars. Servers 8288/8290/8088.

## Fixes applied this pass (app-local/app-local-engine.js)
1. STD_TO_ENGINE gained:
   - `Gaps`       -> `InactivityGaps@goat-basicstudies-1`
   - `RCI_Ribbon` -> `rank_correlation_index@goat-basicstudies-1`
2. `resolveStdStudy` input mapping is now type-checked: a positional `in_N` value is only
   copied into the engine input when its JS type matches that input's declared default.
   Cause: some STD scripts order inputs differently (price source first), so a blind
   positional copy pushed `"close"` into the numeric period -> all-null series.
   This fixed: **Kaufman's adaptive moving average** (`{periods:"close"}`) and
   **Rank correlation index** (`{in_0:"close"}`), and **RCI ribbon** with it.

Verified live (values over ~1200 bars):
- Rank correlation index  -> done, engineId rank_correlation_index, 1195 plotted values
- Kaufman's adaptive MA   -> done, engineId Moving Average Adaptive, 1196 plotted values
- RCI ribbon              -> done, engineId rank_correlation_index, 1196 plotted values
- Gaps                    -> mapped, engineId InactivityGaps, EMPTY on this continuous index
                             (no session gaps; renders nothing, no error)

## Technicals / Indicators — 127 items
- WORKING (87): 86 as previously verified + RCI ribbon.
  (Kaufman's AMA and Rank correlation index were "done but 0 values" — now genuinely plot.)
  Non-series: Pivot points standard (levels; 0 series values is expected).
- DECLINED (37): no Goat runtime / no engine twin.
- MAPPED-BUT-EMPTY (1): Gaps -> InactivityGaps (no gaps on NAS100).
- NO ENGINE TWIN (1): Seasonality (`Seasonals@goat-basicstudies-283`; nothing similar in engine).
- Trading sessions (`Sessions@goat-basicstudies-283`) -> resolves to `Sessions@goat-basicstudies-1`
  (non-series) but yields no output on this instrument (empty).

Declined (37):
- Pure Goat, no engine twin (27): 24-hour volume; Auto fib extension; Auto fib retracement;
  Auto key levels; Auto pitchfork; Average daily range; BBTrend; Bollinger Bars; Bull bear power;
  Chandelier exit; Cumulative volume index; Negative volume index; Open interest; Performance;
  Positive volume index; Price target; Pring's special K; RSI divergence indicator;
  Relative volume at time; Rob Booker - Ziv ghost pivots; Stochastic momentum index;
  Technical ratings; Time-weighted average price; Ulcer index; Up/down volume;
  Visible average price; Woodies CCI.
- Named `goat-basicstudies-283` Goat scripts (9): Cumulative volume delta; Moon phases;
  Multi-time period charts; Pivot points high low; Rob Booker - intraday pivot points;
  Rob Booker - Knoxville divergence; Rob Booker - missed pivot points; Rob Booker - reversal;
  Volume delta.
- `Auto trendlines` -> `goat-chart_patterns` (chart-pattern engine, Goat/pattern runtime).

All of the above need a Goat interpreter (or a hand port) to run; the shipped engine has none.

## Strategies — 23 items
- ALL DECLINED (23). They are Goat strategies and also need a backtester. No engine twin.
  Bar up/down; Bollinger Bands; Bollinger Bands directed; Channel breakout; Consecutive up/down;
  Greedy; Inside bar; Keltner channels; MACD; Momentum; Moving average crossover; Outside bar;
  Parabolic SAR; Pivot extension; Pivot reversal; Price channel; Rob Booker - ADX breakout;
  RSI; Stochastic slow; Supertrend; Technical ratings; Two moving averages crossover;
  Volatility expansion-close.

## Profiles — 8 items
- WORKING non-series (2): Session volume profile (`VbPSessions@goat-volumebyprice-178`),
  Visible range volume profile (`VbPVisible`). ~15 s each.
- DECLINED (5): Time price opportunity; Session time price opportunity; Auto anchored volume
  profile; Fixed range volume profile; Periodic volume profile (`VbPPeriodic@...-193`).
- NO ENGINE RESPONSE (1): Session volume profile HD (`VbPSessionsRoughDetailed`).

## Options — 2 items
- BOTH DECLINED: Options Expected Move; Options volume profile. (Need options-chain data.)

## Patterns — 64 items
- ALL DECLINED (64): 18 chart patterns + 46 candlestick patterns (Goat).

## Community tabs
- Editors' picks (46): ALL DECLINED (Goat).
- Top: large list (community). Sampled ~44 -> all declined; 2 premium LuxAlgo items blocked at
  add (paid). Representative: same Goat-only behaviour.
- Trending: sampled 9 -> all declined; identical behaviour to Top.

## Fix buckets (summary)
- WORKING (no change needed): Indicators 87; Profiles 2 non-series.
- FIXED THIS PASS: Rank correlation index; Kaufman's adaptive moving average; RCI ribbon.
- MAP-ONLY (applied): Gaps (empty on index).
- DATA-NEEDED: Options (options chain); Trading sessions/Seasonality (session calendar);
  Profiles HD (volumebyprice detailed).
- GOAT-REQUIRED (no engine twin): 37 Indicators, 23 Strategies, 64 Patterns, 46 Editors' picks,
  Top/Trending community scripts, most Profiles/Options.
