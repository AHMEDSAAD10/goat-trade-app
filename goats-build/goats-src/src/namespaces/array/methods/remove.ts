// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { GoatRuntimeError } from '../../../errors/GoatRuntimeError';

export function remove(context: any) {
    return (id: GoatArrayObject, index: number): any => {
        // Goat Script v6: negative indices count backwards from the end.
        const resolved = index < 0 ? id.array.length + index : index;
        // Goat halts the script with a runtime error on out-of-bounds access.
        if (resolved < 0 || resolved >= id.array.length) {
            throw new GoatRuntimeError(
                `Index ${index} is out of bounds, array size is ${id.array.length}.`,
                'array.remove'
            );
        }
        return id.array.splice(resolved, 1)[0];
    };
}
