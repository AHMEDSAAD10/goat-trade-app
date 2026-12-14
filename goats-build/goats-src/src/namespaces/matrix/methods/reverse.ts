// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';

export function reverse(context: Context) {
    return (id: GoatMatrixObject) => {
        id.matrix.reverse();
        for (const row of id.matrix) {
            row.reverse();
        }
    };
}
