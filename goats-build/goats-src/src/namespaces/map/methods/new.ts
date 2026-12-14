// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';

export function new_fn(context: Context) {
    // `valueType` is 'string' for map.new<K, string>() (passed by the transpiler).
    return (valueType?: string): GoatMapObject => {
        const map = new GoatMapObject(context);
        if (valueType === 'string') map.valueType = valueType;
        return map;
    };
}
