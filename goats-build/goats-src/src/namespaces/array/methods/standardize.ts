// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';

export function standardize(context: any) {
    return (id: GoatArrayObject): GoatArrayObject => {
        const mean = context.array.avg(id);
        const stdev = context.array.stdev(id);

        if (isNaN(stdev)) {
            return new GoatArrayObject(
                id.array.map(() => NaN),
                GoatArrayType.float,
                context
            );
        }

        if (stdev === 0) {
            // If stdev is 0, Goat Script appears to return 1s.
            // This is an edge case behavior observed in testing.
            return new GoatArrayObject(
                id.array.map(() => 1),
                GoatArrayType.float,
                context
            );
        }

        return new GoatArrayObject(
            id.array.map((x) => (x - mean) / stdev),
            GoatArrayType.float,
            context
        );
    };
}
