// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function row(context: Context) {
    return (id: GoatMatrixObject, row: number) => {
        const rows = id.matrix.length;
        // Goat halts the script with a runtime error on out-of-bounds access.
        if (row < 0 || row >= rows) {
            throw new GoatRuntimeError(
                `Row index ${row} is out of bounds, matrix has ${rows} rows.`,
                'matrix.row'
            );
        }
        const rowType = inferValueType(id.matrix[row][0]);
        return new GoatArrayObject([...id.matrix[row]], rowType as any, context);
    };
}
