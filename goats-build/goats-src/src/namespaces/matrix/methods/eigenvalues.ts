// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';

// Simplified eigenvalue algorithm (QR algorithm placeholder)
// For now, only 2x2 is implemented reliably for demonstration.
// Full implementation requires significant math library logic.
function calculateEigenvalues(matrix: number[][]): number[] {
    const n = matrix.length;
    if (n !== 2) return Array(n).fill(NaN); // Only supporting 2x2 for basic compliance

    const a = matrix[0][0];
    const b = matrix[0][1];
    const c = matrix[1][0];
    const d = matrix[1][1];

    const trace = a + d;
    const det = a * d - b * c;

    // lambda^2 - trace*lambda + det = 0
    const delta = trace * trace - 4 * det;
    if (delta < 0) return [NaN, NaN]; // Complex eigenvalues

    const l1 = (trace + Math.sqrt(delta)) / 2;
    const l2 = (trace - Math.sqrt(delta)) / 2;

    return [l1, l2];
}

export function eigenvalues(context: Context) {
    return (id: GoatMatrixObject) => {
        const rows = id.matrix.length;
        const cols = rows > 0 ? id.matrix[0].length : 0;
        if (rows !== cols) {
            const anyType = inferValueType(id.matrix[0][0]);
            return new GoatArrayObject([], anyType as any, context);
        }

        const vals = calculateEigenvalues(id.matrix);
        const valueType = inferValueType(vals[0]);
        return new GoatArrayObject(vals, valueType as any, context);
    };
}
