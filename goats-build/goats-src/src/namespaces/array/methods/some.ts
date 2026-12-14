// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function some(context: any) {
    return (id: GoatArrayObject): boolean => {
        return id.array.some((value: number) => !isNaN(value) && value);
    };
}
