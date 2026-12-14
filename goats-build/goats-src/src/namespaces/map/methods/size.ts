// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';

export function size(context: Context) {
    return (id: GoatMapObject) => {
        return id.map.size;
    };
}

