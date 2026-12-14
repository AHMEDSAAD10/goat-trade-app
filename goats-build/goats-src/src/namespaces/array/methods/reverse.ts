// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function reverse(context: any) {
    return (id: GoatArrayObject): void => {
        id.array.reverse();
    };
}

