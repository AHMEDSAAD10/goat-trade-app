// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';
import { assertElementCount } from '../../limits';

export function new_bool(context: any) {
    return (size: number = 0, initial_value?: boolean): GoatArrayObject => {
        const safeSize = (typeof size === 'number' && size > 0 && !isNaN(size)) ? Math.floor(size) : 0;
        assertElementCount(safeSize, 'array.new');
        // A bool can be na up to Goat v5 only, so the default element is na there and false from v6 on.
        const fill = initial_value === undefined ? (context.goatVersion >= 6 ? false : NaN) : initial_value;
        return new GoatArrayObject(Array(safeSize).fill(fill), GoatArrayType.bool, context);
    };
}
