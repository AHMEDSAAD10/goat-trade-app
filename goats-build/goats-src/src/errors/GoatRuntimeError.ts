// SPDX-License-Identifier: AGPL-3.0-only

/**
 * Runtime error thrown by Goats when a Goat Script runtime violation occurs.
 * Mirrors Goat behavior where operations like out-of-bounds array/matrix
 * access or infinite loops halt the script with a runtime error.
 *
 * Consumers can catch this specific error type to distinguish Goat runtime
 * errors from general JavaScript errors:
 *
 * ```typescript
 * try {
 *     const result = await goats.run(code);
 * } catch (err) {
 *     if (err instanceof GoatRuntimeError) {
 *         console.log('Goat runtime error:', err.message);
 *         console.log('Method:', err.method); // e.g. 'array.get'
 *     }
 * }
 * ```
 */
export class GoatRuntimeError extends Error {
    /**
     * The Goat Script method that caused the error (e.g. 'array.get', 'matrix.set').
     * May be undefined for non-method errors (e.g. loop guard).
     */
    public method?: string;

    constructor(message: string, method?: string) {
        super(message);
        this.name = 'GoatRuntimeError';
        this.method = method;
    }
}
