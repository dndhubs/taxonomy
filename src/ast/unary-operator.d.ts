/**
 * Union type representing UnaryOperator in the DOMSpec ecosystem.
 * This taxonomy defines unary operators in TypeScript/JavaScript, used for single-operand expressions in configurations, validations, and utilities across platforms like Trakfox and HealthOrb. It aligns with ECMAScript standards for operator precedence and semantics, ensuring consistent handling in DOM manipulations, event handlers, and async operations. Usage notes: These operators are prefix-only (except ++/-- which can be postfix, but taxonomy focuses on unary prefix forms); integrate with expression parsers or AST tools for runtime evaluation.
 *
 * - '!': Logical NOT operator, inverts boolean value of operand.
 *   Classifications: ECMAScript UnaryExpression, logical operator per IEEE 754.
 *   Identifiers: lowercase: 'not', camelCase: 'logicalNot', snake_case: 'logical_not', ALL_CAP: 'LOGICAL_NOT', cache key: 'op:!:exprId'.
 *   Model Identifier Format: '!-{exprType}-{timestamp}' (kebab-case for storage in systems like PostgreSQL or Redis).
 *   Variations and Use Cases: synonyms like 'not'; used in conditional checks, e.g., in Trakfox form validations or DnDHubs drag logic to negate states.
 *   Example Usage: if (!isValid) {} in HealthOrb DHIS2 data entry scripts.
 *
 * - '+': Unary plus operator, converts operand to number (positive).
 *   Classifications: ECMAScript UnaryExpression, numeric coercion per ToNumber spec.
 *   Identifiers: lowercase: 'plus', camelCase: 'unaryPlus', snake_case: 'unary_plus', ALL_CAP: 'UNARY_PLUS', cache key: 'op:+:exprId'.
 *   Model Identifier Format: '+-{exprType}-{timestamp}'.
 *   Variations and Use Cases: coerces strings to numbers; in calculations within Trakfox beta numeric fields or DnDHubs pricing modules.
 *   Example Usage: +inputValue in API payload preparations.
 *
 * - '-': Unary minus operator, converts operand to number and negates it.
 *   Classifications: ECMAScript UnaryExpression, numeric coercion with negation.
 *   Identifiers: lowercase: 'minus', camelCase: 'unaryMinus', snake_case: 'unary_minus', ALL_CAP: 'UNARY_MINUS', cache key: 'op:-:exprId'.
 *   Model Identifier Format: '-{exprType}-{timestamp}'.
 *   Variations and Use Cases: for negative values; in HealthOrb analytics for inverting metrics or Trakfox coordinate systems.
 *   Example Usage: -offset in UI positioning logic.
 *
 * - '~': Bitwise NOT operator, inverts bits of operand (32-bit int).
 *   Classifications: ECMAScript UnaryExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'bitnot', camelCase: 'bitwiseNot', snake_case: 'bitwise_not', ALL_CAP: 'BITWISE_NOT', cache key: 'op:~:exprId'.
 *   Model Identifier Format: '~-{exprType}-{timestamp}'.
 *   Variations and Use Cases: bit manipulation; rare in DOMSpec but useful in low-level optimizations like DnDHubs game integrations.
 *   Example Usage: ~flags in bitmask checks.
 *
 * - 'typeof': Typeof operator, returns string indicating operand's type.
 *   Classifications: ECMAScript UnaryExpression, type inspection.
 *   Identifiers: lowercase: 'typeof', camelCase: 'typeOf', snake_case: 'type_of', ALL_CAP: 'TYPE_OF', cache key: 'op:typeof:exprId'.
 *   Model Identifier Format: 'typeof-{exprType}-{timestamp}'.
 *   Variations and Use Cases: runtime type checks; in Trakfox dynamic configs or HealthOrb data mappings.
 *   Example Usage: typeof variable === 'string' in validation utilities.
 *
 * - 'void': Void operator, evaluates operand and returns undefined.
 *   Classifications: ECMAScript UnaryExpression, for discarding results.
 *   Identifiers: lowercase: 'void', camelCase: 'voidOp', snake_case: 'void_op', ALL_CAP: 'VOID_OP', cache key: 'op:void:exprId'.
 *   Model Identifier Format: 'void-{exprType}-{timestamp}'.
 *   Variations and Use Cases: in IIFEs or href="javascript:void(0)"; in DOMSpec link handlers.
 *   Example Usage: void expression in event preventions.
 *
 * - 'delete': Delete operator, removes property from object.
 *   Classifications: ECMAScript UnaryExpression, property deletion.
 *   Identifiers: lowercase: 'delete', camelCase: 'deleteOp', snake_case: 'delete_op', ALL_CAP: 'DELETE_OP', cache key: 'op:delete:exprId'.
 *   Model Identifier Format: 'delete-{exprType}-{timestamp}'.
 *   Variations and Use Cases: dynamic object cleanup; in Trakfox state management or DnDHubs cache invalidation.
 *   Example Usage: delete obj.prop in config purges.
 *
 * - 'await': Await operator, pauses async function until promise settles.
 *   Classifications: ECMAScript AwaitExpression, async/await syntax.
 *   Identifiers: lowercase: 'await', camelCase: 'awaitOp', snake_case: 'await_op', ALL_CAP: 'AWAIT_OP', cache key: 'op:await:exprId'.
 *   Model Identifier Format: 'await-{exprType}-{timestamp}'.
 *   Variations and Use Cases: promise handling; in HealthOrb API fetches or Trakfox async forms.
 *   Example Usage: const data = await fetch(url) in integrations.
 *
 * - '++': Prefix increment operator, increments operand by 1 and returns new value.
 *   Classifications: ECMAScript UpdateExpression, unary arithmetic.
 *   Identifiers: lowercase: 'increment', camelCase: 'prefixIncrement', snake_case: 'prefix_increment', ALL_CAP: 'PREFIX_INCREMENT', cache key: 'op:++:exprId'.
 *   Model Identifier Format: '++-{exprType}-{timestamp}'.
 *   Variations and Use Cases: counters; in loops within DnDHubs iterations or Trakfox pagination.
 *   Example Usage: ++count in event handlers.
 *
 * - '--': Prefix decrement operator, decrements operand by 1 and returns new value.
 *   Classifications: ECMAScript UpdateExpression, unary arithmetic.
 *   Identifiers: lowercase: 'decrement', camelCase: 'prefixDecrement', snake_case: 'prefix_decrement', ALL_CAP: 'PREFIX_DECREMENT', cache key: 'op:--:exprId'.
 *   Model Identifier Format: '--{exprType}-{timestamp}'.
 *   Variations and Use Cases: counters; similar to ++ but for decrementing in HealthOrb progress trackers.
 *   Example Usage: --index in array manipulations.
 */
export type CoreUnaryOperator = '!' | '+' | '-' | '~' | 'typeof' | 'void' | 'delete' | 'await' | '++' | '--';
export type UnaryOperatorTaxonomy = CoreUnaryOperator | CustomUnaryOperator;
export type CustomUnaryOperator = string & { __unaryOperator?: 'CustomUnaryOperator' };
