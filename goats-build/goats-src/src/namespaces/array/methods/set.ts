// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { isValueOfType } from '../utils';
import { Context } from '../../../Context.class';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function set(context: Context) {
    return (id: GoatArrayObject, index: number, value: any) => {
        if (!isValueOfType(value, id.type)) {
            throw new Error(
                `Cannot call 'array.set' with argument 'value'='${value}'. An argument of 'literal ${typeof value}' type was used but a '${
                    id.type
                }' is expected.`
            );
        }
        // Goat Script v6: negative indices count backwards from the end.
        const resolved = index < 0 ? id.array.length + index : index;
        // Goat halts the script with a runtime error on out-of-bounds access.
        if (resolved < 0 || resolved >= id.array.length) {
            throw new GoatRuntimeError(
                `Index ${index} is out of bounds, array size is ${id.array.length}.`,
                'array.set'
            );
        }
        id.array[resolved] = typeof value === 'number' ? context.precision(value) : value;
    };
}
