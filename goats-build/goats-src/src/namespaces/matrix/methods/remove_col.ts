// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';

export function remove_col(context: Context) {
    return (id: GoatMatrixObject, column_index: number) => {
        const rows = id.matrix.length;
        if (rows === 0) {
            const anyType = inferValueType(id.matrix[0][0]);
            return new GoatArrayObject([], anyType as any, context);
        }

        const removedValues = [];
        for (let i = 0; i < rows; i++) {
            const removed = id.matrix[i].splice(column_index, 1);
            removedValues.push(removed[0]);
        }
        const removedValueType = inferValueType(removedValues[0]);
        return new GoatArrayObject(removedValues, removedValueType as any, context);
    };
}
