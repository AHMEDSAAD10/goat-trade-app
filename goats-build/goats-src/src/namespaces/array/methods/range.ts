// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { Context } from '../../../Context.class';

export function range(context: Context) {
    return (id: GoatArrayObject): number => {
        return context.precision(context.goat.array.max(id) - context.goat.array.min(id));
    };
}
