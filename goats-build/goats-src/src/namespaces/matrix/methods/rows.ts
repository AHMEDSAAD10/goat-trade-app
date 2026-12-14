// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';

export function rows(context: Context) {
    return (id: GoatMatrixObject) => {
        return id.matrix.length;
    };
}

