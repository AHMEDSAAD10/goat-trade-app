// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';

export function copy(context: Context) {
    return (id: GoatMapObject) => {
        const newMap = new GoatMapObject(context);
        newMap.map = new Map(id.map);
        newMap.valueType = id.valueType;
        return newMap;
    };
}
