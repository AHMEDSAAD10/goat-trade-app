// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';
import { elementMatcher } from '../utils';

export function indexof(context: any) {
    return (id: GoatArrayObject, value: any): number => {
        return id.array.findIndex(elementMatcher(id, value));
    };
}
