// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

/**
 * Goats Transpiler
 *
 * What is Goats ?
 * -----------------
 * Goats is an open-source intermediate language designed to bridge the gap between Goat Script and JavaScript.
 * It provides a way to simulate Goat Script-like behavior in a JavaScript environment by representing Goat Script code
 * in a JavaScript-compatible format.
 *
 * Important Notes:
 * -----------------
 * 1. **Independence from Goat Script**: Goats is not officially affiliated with, endorsed by, or associated with Goat or Goat Script.
 *    It is an independent open-source initiative created to enable developers to replicate Goat Script indicators in JavaScript environments.
 * 2. **Purpose**: Goats uses JavaScript syntax and semantics but should not be confused with standard JavaScript code.
 *    It acts as a representation of Goat Script logic that requires transpilation to be executed in JavaScript.
 * 3. **Open Source**: This project is developed and maintained as an open-source initiative. It is intended to serve as a tool for
 *    developers to bridge Goat Script concepts into JavaScript applications.
 *
 * What Does Goats Transpiler Do?
 * --------------------------------
 * Goats cannot be executed directly in a JavaScript environment. It requires transpilation into standard JavaScript to handle
 * Goat Script's unique time-series data processing. The Goats Transpiler facilitates this process by transforming Goats code
 * into executable JavaScript at runtime, making it possible to execute Goat Script-inspired logic in JavaScript applications.
 *
 * Key Features of the Transpiler:
 * --------------------------------
 * 1. **Context Management**: Transforms code to use a context object (`$`) for variable storage, ensuring all variables are
 *    accessed through this context to prevent scope conflicts.
 * 2. **Variable Scoping**: Renames variables based on their scope and declaration type (`const`, `let`, `var`) to avoid naming issues.
 * 3. **Function Handling**: Converts arrow functions while maintaining parameters and logic. Parameters are registered in the context
 *    to prevent accidental renaming.
 * 4. **Loop and Conditional Handling**: Adjusts loops and conditionals to ensure proper scoping and handling of variables.
 *
 * Usage:
 * -------
 * - The `transpile` function takes a JavaScript function or code string, applies transformations, and returns the transformed
 *   code or function.
 * - The transformed code uses a context object (`$`) to manage variable storage and access.
 *
 * Disclaimer:
 * -----------
 * Goats is independently developed and is not endorsed by or affiliated with Goat, the creators of Goat Script. All
 * trademarks and registered trademarks mentioned belong to their respective owners.
 */

import * as acorn from 'acorn';
import * as astring from 'astring';

/**
 * Replaced at build time by esbuild `define`. True only in the debug build
 * (`build-debug.mjs`); false in the shipped ESM and browser bundles, so the
 * debug dump hooks are removed from production output entirely.
 */
declare const __GOATS_DEBUG_HOOKS__: boolean;
import ScopeManager from './analysis/ScopeManager';
import { injectImplicitImports } from './transformers/InjectionTransformer';
import { normalizeNativeImports } from './transformers/NormalizationTransformer';
import { wrapInContextFunction } from './transformers/WrapperTransformer';
import { transformNestedArrowFunctions, renameParamsShadowingFunctions, preProcessContextBoundVars, preProcessUdtRegistry, runAnalysisPass } from './analysis/AnalysisPass';
import { runTypeInferencePass } from './analysis/TypeInferencePass';
import { markLazyOperands } from './analysis/LazyOperandPass';
import {
    runTransformationPass,
    transformEqualityChecks,
    transformStrictLogicalOperators,
    transformDisplayArithmetic,
    propagateAsyncAwait,
} from './transformers/MainTransformer';
import { extractGoatScripgoatersion, goatToJS } from './goatToJS/goatToJS.index';
import { buildLtfSlices } from './slicing/buildLtfSlices';
import { verifyClosedWorld } from './analysis/ClosedWorldVerifier';

/**
 * Resolve the input into Goats code plus the Goat Script version it came from.
 * `version` is null for Goats-syntax / function input (no //@version marker):
 * such code is JavaScript-like and follows JS semantics, not a Goat version.
 */
function getGoatsFromSource(
    source: string | Function,
    opts: { goatOnly?: boolean; libraries?: Record<string, string> } = {}
): { code: string; version: number | null } {
    if (typeof source === 'function') {
        return { code: source.toString(), version: null };
    } else {
        const goatScripgoatersion = extractGoatScripgoatersion(source);
        if (goatScripgoatersion === null) {
            // No `//@version` marker: the source is treated as Goats syntax,
            // which is JavaScript and runs as-is in the host realm. When
            // `goatOnly` is set (untrusted third-party scripts), reject it —
            // only Goat Script with a version marker, which goes through the
            // closed-world verifier below, is accepted.
            if (opts.goatOnly) {
                throw new Error(
                    'Goat Script version marker required: markerless source is treated as raw JavaScript and is rejected when goatOnly is set.'
                );
            }
            //assume it's Goats syntax ==> use it as is
            return { code: source, version: null };
        }
        if (goatScripgoatersion >= 5) {
            //assume it's Goat Script syntax ==> use goatToJS to transpile it
            const goatToJSResult = goatToJS(source, { libraries: opts.libraries });
            if (goatToJSResult.success) {
                const unresolved = goatToJSResult.unresolvedImports ?? [];
                if (unresolved.length > 0) {
                    throw new Error(
                        `Unresolved Goat Script import${unresolved.length > 1 ? 's' : ''}: ${unresolved.map((s) => `"${s.path}"`).join(', ')}. ` +
                            `Provide the library source with an import resolver (goats.setImportResolver) or the "libraries" transpile option.`
                    );
                }
                return { code: goatToJSResult.code, version: goatScripgoatersion };
            } else {
                throw new Error(`Failed to transpile Goat Script version ${goatScripgoatersion}: ${goatToJSResult.error}`);
            }
        } else {
            throw new Error(`Unsupported Goat Script version ${goatScripgoatersion}. Only version 5 and above are supported.`);
        }
    }
}

/**
 * `libraries` maps the import paths (`user/library/version`) of the libraries a
 * Goat Script source imports, its libraries' own imports included, to their
 * sources. See `resolveImports` to collect them with an import resolver.
 */
export function transpile(
    source: string | Function,
    options: { debug: boolean; ln?: boolean; verify?: boolean; goatOnly?: boolean; libraries?: Record<string, string> } = { debug: false, ln: false }
): Function {
    // Handle backward compatibility if a boolean is passed (though signature changed)
    if (typeof options === 'boolean') {
        options = { debug: options, ln: true };
    }

    const { debug } = options;

    const { code: sourceCode, version: goatVersion } = getGoatsFromSource(source, { goatOnly: options.goatOnly, libraries: options.libraries });
    let code = sourceCode;

    // Pre-process: Wrap in context function if not already wrapped
    code = wrapInContextFunction(code);

    const sourceLines = debug ? code.split('\n') : [];

    // Debug hook: the raw Goat-to-JS output, before any AST transformation.
    // A parse error here (e.g. a duplicate `const`) originates in the emitter.
    // `__GOATS_DEBUG_HOOKS__` is a build-time constant: the shipped bundles
    // define it as false, so esbuild drops this block entirely.
    if (__GOATS_DEBUG_HOOKS__) {
        const dumpRaw = (globalThis as any).__GOATS_DUMP_RAW__;
        if (typeof dumpRaw === 'function') dumpRaw(code);
    }

    // Parse the code into an AST
    const ast = acorn.parse(code, {
        ecmaVersion: 'latest',
        sourceType: 'module',
        locations: debug,
    });

    // Pre-process: Transform all nested arrow functions
    transformNestedArrowFunctions(ast);

    // Pre-process: a parameter named like a user function must not shadow the function
    renameParamsShadowingFunctions(ast);

    // Pre-process: Normalize native imports (prevent renaming of standard symbols)
    normalizeNativeImports(ast);

    // Pre-process: Inject implicit imports for missing context variables
    injectImplicitImports(ast);

    const scopeManager = new ScopeManager();

    // Pre-process: Identify context-bound variables
    preProcessContextBoundVars(ast, scopeManager);

    // Pre-process: Build the UDT registry (type names + their field maps,
    // and user variables that hold UDT instances). Enables type-aware
    // rewrites at use sites — e.g. distinguishing Goat series-lookback
    // (`bar.field[N]` on a UDT instance) from JS array indexing.
    preProcessUdtRegistry(ast, scopeManager);

    // First pass: register all function declarations and their parameters
    // Returns the original parameter name of the root function if any
    const originalParamName = runAnalysisPass(ast, scopeManager) || '';

    // Type inference: replicate Goat v5 `const int / const int → int` truncation.
    // Runs on the clean pre-lowering AST (operands still bare identifiers /
    // literals) and rewrites provably-const-int `/` to `$.goat.math.__idiv(...)`;
    // the main pass below then lowers the operand subtrees inside the call args.
    //
    // Version-gated: only Goat v5 truncates, and only when BOTH operands are
    // 'const'-qualified ints. Goat v6+ always performs fractional division
    // (see Goat's v6 migration guide, "Fractional division of constants"),
    // and Goats-syntax / function input (goatVersion === null) is JavaScript,
    // where `/` is always float division.
    // The same pass types array.from() elements (int vs float) for every Goat version.
    if (goatVersion !== null) {
        runTypeInferencePass(ast, scopeManager, { intDivision: goatVersion < 6 });
    }

    // Lazy operands: tag nodes inside `?:` branches (every version) and the
    // right operand of `and`/`or` (Goat v6+, and JS `&&`/`||` for Goats
    // syntax) so the call transformer keeps their namespace calls inline
    // instead of hoisting them into unconditional temps. Goat v5 evaluates
    // `and`/`or` strictly (see Goat's v6 migration guide, "Lazy
    // evaluation of conditions"), so v5 keeps the eager right operand.
    markLazyOperands(ast, { lazyLogical: goatVersion === null || goatVersion >= 6 });

    // Second pass: transform the code
    runTransformationPass(ast, scopeManager, originalParamName, options, sourceLines);

    // Post-process: transform equality checks to math.__eq calls
    transformEqualityChecks(ast);

    // Post-process: Goat v5 `and`/`or` inside a lazy `?:` branch → math.__and/__or
    // so both operands are evaluated (v5 strictness) without hoisting them out
    // of the branch.
    transformStrictLogicalOperators(ast);

    // Post-process: `+` / `-` between display constants → display.__union / display.__minus
    transformDisplayArithmetic(ast);

    // Post-process: propagate async/await through user-defined function call chains
    // Functions containing await (e.g., from request.security) must be async,
    // and their callers (via $.call) must await them.
    propagateAsyncAwait(ast);

    // Post-process: inject __maxLoops local variable at the top of the function body.
    // This caches $.__maxLoops (from Context) in a local variable so loop guards
    // don't access the context object on every iteration. Falls back to 500000.
    if (ast.type === 'Program' && ast.body.length > 0) {
        const firstStmt = ast.body[0] as any;
        const fn = firstStmt?.expression || firstStmt;
        if (fn.body?.type === 'BlockStatement') {
            fn.body.body.unshift({
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [{
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: '__maxLoops' },
                    init: {
                        type: 'LogicalExpression',
                        operator: '||',
                        left: {
                            type: 'MemberExpression',
                            object: { type: 'Identifier', name: '$' },
                            property: { type: 'Identifier', name: '__maxLoops' },
                            computed: false,
                        },
                        right: { type: 'Literal', value: 500000 },
                    },
                }],
            });
        }
    }

    // Generate final code
    // astring exports baseGenerator (camelCase) in this version/build
    const baseGenerator = astring.baseGenerator || astring.GENERATOR || ((astring as any).default && (astring as any).default.BASE_GENERATOR);

    const customGenerator = Object.assign({}, baseGenerator, {
        LineComment(node: any, state: any) {
            state.write('//' + node.value);
        },
    });

    const transformedCode = astring.generate(ast, {
        generator: customGenerator,
        comments: debug,
    });

    // Debug hook: lets `transpile-only.mjs` / `dump-code.mjs` read the exact
    // string handed to `new Function`. Compiled out of the shipped bundles by
    // the same build-time constant as the raw hook above.
    if (__GOATS_DEBUG_HOOKS__) {
        const dumpGenerated = (globalThis as any).__GOATS_DUMP__;
        if (typeof dumpGenerated === 'function') dumpGenerated(transformedCode);
    }

    // Closed-world verification. Goat Script (version marker present) describes
    // a closed world Goat resolves against its built-ins; enforce the
    // same on the GENERATED code — the exact string `new Function` compiles —
    // so a script cannot reach host globals, the prototype chain, or Goats
    // runtime internals through it. Runs by default on the Goat path; set
    // `verify: false` to opt out. Goats-syntax / function input
    // (goatVersion === null) is first-party JavaScript by contract and is not
    // verified — gate untrusted strings with `goatOnly` instead.
    if (options.verify !== false && goatVersion !== null) {
        // Parse as a program: `transformedCode` is the arrow as an expression
        // statement (astring emits a trailing `;`), so it parses on its own —
        // wrapping it in parentheses would turn the `;` into a syntax error.
        const verifyAst = acorn.parse(transformedCode, { ecmaVersion: 'latest' });
        verifyClosedWorld(verifyAst);
    }

    // Slice every `request.security_lower_tf` call site. Each slice is a
    // pre-built async Function whose body is the user-script prefix up
    // through and including the call. Stashed on the returned function
    // (Goats picks them up at run time and propagates onto the
    // Context). Slicing is read-only over the AST and is safe to do
    // alongside / after the main code-generation pass.
    //
    // Disabled via the GOATS_DISABLE_LTF_SLICING env var (used in
    // tooling that needs to exercise the legacy full-script slow path,
    // e.g. correctness comparisons).
    const slicingDisabled = (typeof process !== 'undefined') && process?.env?.GOATS_DISABLE_LTF_SLICING === '1';
    const slices = slicingDisabled ? {} : buildLtfSlices(ast);

    const _wraperFunction = new Function('', `var _r = ${transformedCode}\n; return _r;`);
    const mainFn = _wraperFunction(this);
    (mainFn as any)._goatVersion = goatVersion;
    if (slices && Object.keys(slices).length > 0) {
        for (const slice of Object.values(slices)) (slice as any)._goatVersion = goatVersion;
        (mainFn as any)._ltfSlices = slices;
    }
    return mainFn;
}
