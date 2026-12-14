// SPDX-License-Identifier: AGPL-3.0-only

import { GoatMatrixObject } from '../GoatMatrixObject';
import { Context } from '../../../Context.class';

import { Series } from '../../../Series';
import { GoatArrayObject } from '../../array/GoatArrayObject';

export function add_col(context: Context) {
    return (id: GoatMatrixObject, column_index?: number, values?: any) => {
        const rows = id.matrix.length;
        
        let colValues: any[] = [];
        if (values) {
            if (values instanceof GoatArrayObject) {
                colValues = values.array;
            } else if (Array.isArray(values)) {
                colValues = values;
            } else {
                colValues = [values];
            }
        }

        if (rows === 0) {
            // Create rows based on colValues length
            for (let i = 0; i < colValues.length; i++) {
                let val = colValues[i];
                if (val instanceof Series) val = val.get(0);
                id.matrix.push([val]);
            }
            return;
        }

        const cols = id.matrix[0].length;
        const index = column_index !== undefined ? column_index : cols;

        for (let i = 0; i < rows; i++) {
            let val = i < colValues.length ? colValues[i] : NaN;
            if (val instanceof Series) val = val.get(0);
            id.matrix[i].splice(index, 0, val);
        }
    };
}

