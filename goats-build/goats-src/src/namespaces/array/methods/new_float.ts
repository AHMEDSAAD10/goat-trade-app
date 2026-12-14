// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';
import { Context } from '../../../Context.class';
import { assertElementCount } from '../../limits';

export function new_float(context: Context) {
    return (size: number = 0, initial_value: number = NaN): GoatArrayObject => {
        // Guard: na (NaN) or negative size → empty array (matches Goat behavior)
        const safeSize = (typeof size === 'number' && size > 0 && !isNaN(size)) ? Math.floor(size) : 0;
        assertElementCount(safeSize, 'array.new');
        return new GoatArrayObject(Array(safeSize).fill(context.precision(initial_value)), GoatArrayType.float, context);
    };
}
