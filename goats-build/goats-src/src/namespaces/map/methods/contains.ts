// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';
import { resolveMapKey } from '../utils';

export function contains(context: Context) {
    return (id: GoatMapObject, key: any) => {
        return id.map.has(resolveMapKey(id.map, key));
    };
}
