// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';

export function is_symmetric(context: Context) {
    return (id: GoatMatrixObject) => {
        const rows = id.matrix.length;
        if (rows === 0) return false;
        const cols = id.matrix[0].length;
        if (rows !== cols) return false;
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < i; j++) {
                if (id.matrix[i][j] !== id.matrix[j][i]) return false;
            }
        }
        return true;
    };
}

