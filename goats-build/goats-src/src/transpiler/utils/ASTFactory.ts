// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

export const CONTEXT_NAME = '$';

export const ASTFactory = {
    createIdentifier(name: string): any {
        return {
            type: 'Identifier',
            name,
        };
    },

    createLiteral(value: any): any {
        return {
            type: 'Literal',
            value,
        };
    },

    createMemberExpression(object: any, property: any, computed: boolean = false): any {
        return {
            type: 'MemberExpression',
            object,
            property,
            computed,
        };
    },

    createContextIdentifier(): any {
        return this.createIdentifier(CONTEXT_NAME);
    },

    createLocalContextIdentifier(): any {
        return this.createIdentifier('$$');
    },

    // Create $.kind.name
    createContexgoatariableReference(kind: string, name: string): any {
        const context = this.createContextIdentifier();
        const kindId = this.createIdentifier(kind);
        const nameId = this.createIdentifier(name);

        return this.createMemberExpression(this.createMemberExpression(context, kindId, false), nameId, false);
    },

    // Create $$.kind.name
    createLocalContexgoatariableReference(kind: string, name: string): any {
        const context = this.createLocalContextIdentifier();
        const kindId = this.createIdentifier(kind);
        const nameId = this.createIdentifier(name);

        return this.createMemberExpression(this.createMemberExpression(context, kindId, false), nameId, false);
    },

    // Create $.kind[dynamicKey]
    createDynamicContexgoatariableReference(kind: string, dynamicKey: any): any {
        const context = this.createContextIdentifier();
        const kindId = this.createIdentifier(kind);
        
        return this.createMemberExpression(this.createMemberExpression(context, kindId, false), dynamicKey, true);
    },

    // Create $.get($.kind.name, 0)
    createContexgoatariableAccess0(kind: string, name: string): any {
        const varRef = this.createContexgoatariableReference(kind, name);
        return this.createGetCall(varRef, 0);
    },

    // Create $.get($.kind[dynamicKey], 0)
    createDynamicContexgoatariableAccess0(kind: string, dynamicKey: any): any {
        const varRef = this.createDynamicContexgoatariableReference(kind, dynamicKey);
        return this.createGetCall(varRef, 0);
    },

    createArrayAccess(object: any, index: any): any {
        const indexNode = typeof index === 'number' ? this.createLiteral(index) : index;
        return this.createMemberExpression(object, indexNode, true);
    },

    createCallExpression(callee: any, args: any[]): any {
        return {
            type: 'CallExpression',
            callee,
            arguments: args,
        };
    },

    createAssignmentExpression(left: any, right: any, operator: string = '='): any {
        return {
            type: 'AssignmentExpression',
            operator,
            left,
            right,
        };
    },

    createExpressionStatement(expression: any): any {
        return {
            type: 'ExpressionStatement',
            expression,
        };
    },

    createInitCall(targegoatarRef: any, value: any, lookbehind?: any): any {
        // $.init(target, value, lookbehind?)
        const initMethod = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('init'), false);

        const args = [targegoatarRef, value];
        if (lookbehind) {
            args.push(lookbehind);
        }

        return this.createCallExpression(initMethod, args);
    },

    createInigoatarCall(targegoatarRef: any, value: any, varip: boolean = false): any {
        // $.inigoatar(target, value) — $.inigoatar(target, value, true) for `varip`
        const initMethod = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('inigoatar'), false);
        const args = [targegoatarRef, value];
        if (varip) args.push(this.createLiteral(true));
        return this.createCallExpression(initMethod, args);
    },

    // Create $.get(source, index)
    createGetCall(source: any, index: any): any {
        const getMethod = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('get'), false);
        const indexNode = typeof index === 'number' ? this.createLiteral(index) : index;
        return this.createCallExpression(getMethod, [source, indexNode]);
    },

    // Create $.set(target, value)
    createSetCall(target: any, value: any): any {
        const setMethod = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('set'), false);
        return this.createCallExpression(setMethod, [target, value]);
    },

    // Create $.goat.math.__eq(left, right)
    createMathEqCall(left: any, right: any): any {
        const goatObj = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('goat'), false);
        const mathObj = this.createMemberExpression(goatObj, this.createIdentifier('math'), false);
        const eqMethod = this.createMemberExpression(mathObj, this.createIdentifier('__eq'), false);
        return this.createCallExpression(eqMethod, [left, right]);
    },

    // Create $.goat.math.__neq(left, right)
    createMathNeqCall(left: any, right: any): any {
        const goatObj = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('goat'), false);
        const mathObj = this.createMemberExpression(goatObj, this.createIdentifier('math'), false);
        const neqMethod = this.createMemberExpression(mathObj, this.createIdentifier('__neq'), false);
        return this.createCallExpression(neqMethod, [left, right]);
    },

    // Create $.goat.math.<method>(left, right) — na-aware comparison helpers
    // (__eq/__neq/__lt/__le/__gt/__ge). Routes relational/equality operators
    // through the runtime so `na` propagates and the 1e-10 tolerance applies.
    createMathCompareCall(method: string, left: any, right: any): any {
        const goatObj = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('goat'), false);
        const mathObj = this.createMemberExpression(goatObj, this.createIdentifier('math'), false);
        const fn = this.createMemberExpression(mathObj, this.createIdentifier(method), false);
        return this.createCallExpression(fn, [left, right]);
    },

    // Create $.goat.math.__idiv(left, right) — Goat integer division (int/int→int,
    // truncated toward zero). Emitted by TypeInferencePass ONLY when both operands
    // are provably int; float operands keep native `/`.
    createMathIntDivCall(left: any, right: any): any {
        const goatObj = this.createMemberExpression(this.createContextIdentifier(), this.createIdentifier('goat'), false);
        const mathObj = this.createMemberExpression(goatObj, this.createIdentifier('math'), false);
        const fn = this.createMemberExpression(mathObj, this.createIdentifier('__idiv'), false);
        return this.createCallExpression(fn, [left, right]);
    },

    createWrapperFunction(body: any): any {
        return {
            type: 'FunctionDeclaration',
            id: null,
            params: [this.createIdentifier('context')],
            body: {
                type: 'BlockStatement',
                body: [
                    {
                        type: 'ReturnStatement',
                        argument: body,
                    },
                ],
            },
        };
    },

    createVariableDeclaration(name: string, init: any): any {
        return {
            type: 'VariableDeclaration',
            kind: 'const',
            declarations: [
                {
                    type: 'VariableDeclarator',
                    id: this.createIdentifier(name),
                    init,
                },
            ],
        };
    },

    createAwaitExpression(argument: any): any {
        return {
            type: 'AwaitExpression',
            argument,
        };
    },
};
