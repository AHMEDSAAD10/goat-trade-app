// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { isArrayOfType } from '../utils';

export function concat(context: any) {
    return (id: GoatArrayObject, other: GoatArrayObject): GoatArrayObject => {
        id.array.push(...other.array);
        return id;
    };
}
