// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';
import { assertElementCount } from '../../limits';

export function new_linefill(context: any) {
    return (size: number = 0, initial_value: any = null): GoatArrayObject => {
        const safeSize = (typeof size === 'number' && size > 0 && !isNaN(size)) ? Math.floor(size) : 0;
        assertElementCount(safeSize, 'array.new');
        return new GoatArrayObject(Array(safeSize).fill(initial_value), GoatArrayType.linefill, context);
    };
}
