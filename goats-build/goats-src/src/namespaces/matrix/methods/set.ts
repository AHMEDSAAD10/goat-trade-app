// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function set(context: Context) {
    return (id: GoatMatrixObject, row: number, col: number, value: any) => {
        const rows = id.matrix.length;
        const cols = rows > 0 ? id.matrix[0].length : 0;
        // Goat halts the script with a runtime error on out-of-bounds access.
        if (row < 0 || row >= rows) {
            throw new GoatRuntimeError(
                `Row index ${row} is out of bounds, matrix has ${rows} rows.`,
                'matrix.set'
            );
        }
        if (col < 0 || col >= cols) {
            throw new GoatRuntimeError(
                `Column index ${col} is out of bounds, matrix has ${cols} columns.`,
                'matrix.set'
            );
        }
        id.matrix[row][col] = value;
    };
}
