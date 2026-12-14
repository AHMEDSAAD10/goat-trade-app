// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

import { tradeCostBasis } from '../utils';

/**
 * Average return of the winning closed trades as a percent: the mean of their
 * strategy.closedtrades.profit_percent. NaN when no winners yet.
 */
export function avg_winning_trade_percent(context: any) {
    return () => {
        const s = context.strategy;
        if (!s || s.wintrades === 0) return NaN;
        const poingoatalue = context.goat?.syminfo?.poingoatalue ?? 1;
        let sum = 0;
        for (const t of s.closedtrades) {
            if ((t.profit ?? 0) > 0) {
                const basis = tradeCostBasis(t, poingoatalue);
                if (basis !== 0) sum += (100 * (t.profit ?? 0)) / basis;
            }
        }
        return sum / s.wintrades;
    };
}
