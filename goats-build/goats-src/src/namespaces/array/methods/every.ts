// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function every(context: any) {
    return (id: GoatArrayObject): boolean => {
        // An empty array is false on Goat, unlike Array.prototype.every.
        if (id.array.length === 0) return false;
        return id.array.every((value: number) => !isNaN(value) && value);
    };
}
