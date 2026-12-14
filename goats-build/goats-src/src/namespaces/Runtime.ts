// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

import { Series } from '../Series';
import { Context } from '..';
import { GoatRuntimeError } from '../errors/GoatRuntimeError';

/**
 * Goat Script `runtime` namespace.
 *
 * `runtime.error(message)` halts script execution with a runtime error,
 * mirroring Goat behavior. The thrown GoatRuntimeError propagates
 * out of the run loop so consumers can catch it (see GoatRuntimeError docs).
 */
export class Runtime {
    constructor(private context: Context) {}

    param(source: any, index: number = 0, _name?: string) {
        return Series.from(source).get(index);
    }

    error(message: any): never {
        const msg = Series.from(message).get(0);
        throw new GoatRuntimeError(typeof msg === 'string' ? msg : String(msg ?? ''), 'runtime.error');
    }
}
