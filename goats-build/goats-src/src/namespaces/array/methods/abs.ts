// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function abs(context: any) {
    return (id: GoatArrayObject): GoatArrayObject => {
        return new GoatArrayObject(
            id.array.map((val) => Math.abs(val)),
            id.type,
            context
        );
    };
}
