// SPDX-License-Identifier: AGPL-3.0-only

import { Series } from '../../../Series';
import { CarryHistory, SortedTail } from '../utils/history';
import { upperBound } from '../utils/windows';

const isNa = (v: any) => v === null || v === undefined || Number.isNaN(v);

/**
 * Percent Rank
 *
 * Returns the percentage of values in the last length previous bars that are less than or equal to the current value.
 *
 * The previous values are kept sorted, so a bar costs a binary search. In a local block, as on
 * Goat, they are the last `length` bars, a skipped bar repeating the last call's value.
 */
export function percentrank(context: any) {
    return (source: any, _length: any, _callId?: string) => {
        const length = Series.from(_length).get(0);
        const series = Series.from(source);

        const currengoatalue = series.get(0);

        // As on Goat, an na value (current or previous) compares false, so it is not counted,
        // and the count is always divided by `length`: an na bar returns 0.
        let count = 0;
        if (_callId) {
            if (!context.taState) context.taState = {};
            const state = (context.taState[_callId] ??= { carry: new CarryHistory(), prev: new SortedTail() });
            const carry: CarryHistory = state.carry;
            const prev: SortedTail = state.prev;
            carry.push(context.idx, currengoatalue, length, series);
            if (carry.newBar) prev.commit();
            else prev.rollback();
            prev.sync(carry.h, length, 1);
            if (context.idx < length) return NaN;
            if (!isNa(currengoatalue)) count = upperBound(prev.sorted, currengoatalue);
        } else if (context.idx < length) {
            return NaN;
        } else if (currengoatalue !== null && currengoatalue !== undefined) {
            for (let i = 1; i <= length; i++) {
                const val = series.get(i);
                if (val !== null && val !== undefined && val <= currengoatalue) count++;
            }
        }

        return context.precision((count / length) * 100);
    };
}
