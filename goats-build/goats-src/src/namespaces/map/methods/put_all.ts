// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';
import { resolveMapKey } from '../utils';

export function put_all(context: Context) {
    return (id: GoatMapObject, id2: GoatMapObject) => {
        for (const [key, value] of id2.map) {
            id.map.set(resolveMapKey(id.map, key), value);
        }
    };
}
