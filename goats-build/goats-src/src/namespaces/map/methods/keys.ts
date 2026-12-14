// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';

export function keys(context: Context) {
    return (id: GoatMapObject) => {
        const keysArray = Array.from(id.map.keys());
        const keyType = inferValueType(keysArray[0]);
        return new GoatArrayObject(keysArray, keyType as any, context);
    };
}
