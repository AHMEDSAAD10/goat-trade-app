// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';

export function remove_row(context: Context) {
    return (id: GoatMatrixObject, row_index: number) => {
        const removed = id.matrix.splice(row_index, 1);
        const removedValueType = inferValueType(removed[0][0]);
        return new GoatArrayObject(removed[0] || [], removedValueType as any, context);
    };
}
