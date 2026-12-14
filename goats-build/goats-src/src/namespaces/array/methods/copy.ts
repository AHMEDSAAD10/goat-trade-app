// SPDX-License-Identifier: AGPL-3.0-only

import { GoatArrayObject } from '../GoatArrayObject';

export function copy(context: any) {
    return (id: GoatArrayObject): GoatArrayObject => {
        return new GoatArrayObject([...id.array], id.type, context);
    };
}
