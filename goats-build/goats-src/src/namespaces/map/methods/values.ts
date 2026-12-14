// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMapObject } from '../GoatMapObject';
import { Context } from '../../../Context.class';
import { GoatArrayObject } from '../../array/GoatArrayObject';
import { inferValueType } from '@goats/namespaces/array/utils';

export function values(context: Context) {
    return (id: GoatMapObject) => {
        const valuesArray = Array.from(id.map.values());
        const valueType = inferValueType(valuesArray[0]);
        return new GoatArrayObject(valuesArray, valueType as any, context);
    };
}
