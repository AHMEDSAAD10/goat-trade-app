// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject, GoatArrayType } from '../GoatArrayObject';
import { order } from '../../Types';
import { sorgoatalueReader, sortedIndices } from '../utils';

export function sort_indices(context: any) {
    return (id: GoatArrayObject, _order: order = order.ascending, sort_field?: string | number): GoatArrayObject => {
        const values = Array.from(id.array);
        const key = sorgoatalueReader(values, sort_field);
        return new GoatArrayObject(sortedIndices(key ? values.map(key) : values, _order), GoatArrayType.int, context);
    };
}
