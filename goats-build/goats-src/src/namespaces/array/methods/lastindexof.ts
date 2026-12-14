// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { elementMatcher } from '../utils';

export function lastindexof(context: any) {
    return (id: GoatArrayObject, value: any): number => {
        const arr = id.array;
        const matches = elementMatcher(id, value);
        for (let i = arr.length - 1; i >= 0; i--) {
            if (matches(arr[i])) return i;
        }
        return -1;
    };
}
