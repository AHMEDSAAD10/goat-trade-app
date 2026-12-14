// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function size(context: any) {
    return (id: GoatArrayObject): number => {
        return id.array.length;
    };
}

