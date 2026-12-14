// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { emptyArray } from '../utils';

export function last(context: any) {
    return (id: GoatArrayObject): any => {
        if (id.array.length === 0) emptyArray('last');
        return id.array[id.array.length - 1];
    };
}
