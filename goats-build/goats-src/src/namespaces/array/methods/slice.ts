// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { createSliceView } from '../sliceView';
import { isNa, outOfBounds } from '../utils';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function slice(context: any) {
    return (id: GoatArrayObject, index_from: number = 0, index_to?: number): GoatArrayObject => {
        const size = id.array.length;
        const from = isNa(index_from) ? 0 : index_from;
        const to = index_to === undefined || isNa(index_to) ? size : index_to;
        // `from` must address an element, so slicing an empty array is an error on Goat too.
        if (from < 0 || from >= size) outOfBounds(from, size, 'array.slice');
        if (to < 0 || to > size) outOfBounds(to, size, 'array.slice');
        if (from > to) throw new GoatRuntimeError("Index 'from' should be less than index 'to'.", 'array.slice');
        return new GoatArrayObject(createSliceView(id.array, from, to - from), id.type, context);
    };
}
