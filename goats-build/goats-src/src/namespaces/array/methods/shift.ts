// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { emptyArray } from '../utils';

export function shift(context: any) {
    return (id: GoatArrayObject): any => {
        if (id.array.length === 0) emptyArray('shift');
        return id.array.shift();
    };
}
