// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';
import { inferArrayType, inferValueType } from '../utils';
import { Context } from '../../../Context.class';
import { assertElementCount } from '../../limits';

export function new_fn(context: Context) {
    return <T>(size?: number, initial_value?: T): GoatArrayObject => {
        const safeSize = (typeof size === 'number' && size > 0 && !isNaN(size)) ? Math.floor(size) : 0;
        assertElementCount(safeSize, 'array.new');
        // When no initial_value is provided, create an untyped (any) array.
        // The generic type parameter (e.g. <supertrend>, <chart.point>) is lost during
        // transpilation, so we can't infer the element type — 'any' accepts all values.
        // Goat Script fills with na when size > 0 and no initial_value is given.
        if (initial_value === undefined) {
            const arr = safeSize ? Array(safeSize).fill(NaN) : [];
            return new GoatArrayObject(arr, GoatArrayType.any, context);
        }
        return new GoatArrayObject(
            Array(safeSize).fill(context.precision((initial_value as number) || 0)),
            inferValueType((initial_value as any) || 0),
            context
        );
    };
}
