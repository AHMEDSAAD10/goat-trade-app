// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function col(context: Context) {
    return (id: GoatMatrixObject, column: number) => {
        const rows = id.matrix.length;
        const cols = rows > 0 ? id.matrix[0].length : 0;
        // Goat halts the script with a runtime error on out-of-bounds access.
        if (column < 0 || column >= cols) {
            throw new GoatRuntimeError(
                `Column index ${column} is out of bounds, matrix has ${cols} columns.`,
                'matrix.col'
            );
        }
        const result = [];
        for (let i = 0; i < rows; i++) {
            result.push(id.matrix[i][column]);
        }
        const columnType = inferValueType(result[0]);
        return new GoatArrayObject(result, columnType as any, context);
    };
}
