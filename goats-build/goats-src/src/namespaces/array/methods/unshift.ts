// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { isValueOfType } from '../utils';
import { Context } from '../../../Context.class';

export function unshift(context: Context) {
    return (id: GoatArrayObject, value: any): void => {
        if (!isValueOfType(value, id.type)) {
            throw new Error(
                `Cannot call 'array.unshift' with argument 'value'='${value}'. An argument of 'literal ${typeof value}' type was used but a '${
                    id.type
                }' is expected.`
            );
        }
        id.array.unshift(typeof value === 'number' ? context.precision(value) : value);
    };
}
