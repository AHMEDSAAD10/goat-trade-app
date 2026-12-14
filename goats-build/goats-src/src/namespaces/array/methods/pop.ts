// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { emptyArray } from '../utils';

export function pop(context: any) {
    return (id: GoatArrayObject): any => {
        if (id.array.length === 0) emptyArray('pop');
        return id.array.pop();
    };
}
