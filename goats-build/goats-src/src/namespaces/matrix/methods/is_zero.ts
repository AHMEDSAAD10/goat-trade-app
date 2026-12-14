// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';

export function is_zero(context: Context) {
    return (id: GoatMatrixObject) => {
        const rows = id.matrix.length;
        if (rows === 0) return true; // Empty matrix is zero? Debatable, but let's say yes or false. Goat: true if all elements zero. No elements -> vacuously true? Or false? Let's check docs or assume true.
        const cols = id.matrix[0].length;
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (id.matrix[i][j] !== 0) return false;
            }
        }
        return true;
    };
}

