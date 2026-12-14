// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { elementMatcher } from '../utils';

export function includes(context: any) {
    return (id: GoatArrayObject, value: any): boolean => {
        return id.array.some(elementMatcher(id, value));
    };
}
