/**
 * Union type representing ArithmeticOperator in the DOMSpec ecosystem.
 * This taxonomy defines arithmetic operators in TypeScript/JavaScript for mathematical operations in configurations, calculations, and data processing across platforms like Trakfox, DnDHubs, and HealthOrb. It aligns with ECMAScript standards for operator precedence and semantics (e.g., IEEE 754 for floating-point arithmetic). Usage notes: Operators are binary and used in expressions for numeric computations; custom operators allow extensibility for domain-specific calculations. Suitable for form validations, analytics, or UI positioning.
 *
 * - '+': Addition operator, adds two numeric operands or concatenates strings.
 *   Classifications: ECMAScript AdditiveExpression, numeric/string operation per ToNumber/ToString.
 *   Identifiers: lowercase: 'add', camelCase: 'addition', snake_case: 'add_op', ALL_CAP: 'ADD_OP', cache key: 'op:+:exprId'.
 *   Model Identifier Format: '+-{exprType}-{timestamp}' (kebab-case for storage in databases like PostgreSQL).
 *   Variations and Use Cases: numeric addition or string concatenation; in Trakfox form calculations or DnDHubs pricing logic.
 *   Example Usage: total + value in shopping cart calculations.
 *
 * - '-': Subtraction operator, subtracts second operand from the first.
 *   Classifications: ECMAScript AdditiveExpression, numeric operation per ToNumber.
 *   Identifiers: lowercase: 'subtract', camelCase: 'subtraction', snake_case: 'subtract_op', ALL_CAP: 'SUBTRACT_OP', cache key: 'op:-:exprId'.
 *   Model Identifier Format: '-{exprType}-{timestamp}'.
 *   Variations and Use Cases: numeric subtraction; in HealthOrb analytics for difference calculations or Trakfox offset adjustments.
 *   Example Usage: position - offset in UI layout logic.
 *
 * - '*': Multiplication operator, multiplies two numeric operands.
 *   Classifications: ECMAScript MultiplicativeExpression, numeric operation per ToNumber.
 *   Identifiers: lowercase: 'multiply', camelCase: 'multiplication', snake_case: 'multiply_op', ALL_CAP: 'MULTIPLY_OP', cache key: 'op:*:exprId'.
 *   Model Identifier Format: '*-{exprType}-{timestamp}'.
 *   Variations and Use Cases: scaling values; in DnDHubs game mechanics or Trakfox form field scaling.
 *   Example Usage: quantity * price in order totals.
 *
 * - '/': Division operator, divides first operand by the second.
 *   Classifications: ECMAScript MultiplicativeExpression, numeric operation per ToNumber.
 *   Identifiers: lowercase: 'divide', camelCase: 'division', snake_case: 'divide_op', ALL_CAP: 'DIVIDE_OP', cache key: 'op:/:exprId'.
 *   Model Identifier Format: '/-{exprType}-{timestamp}'.
 *   Variations and Use Cases: ratio calculations; in HealthOrb statistical reports or Trakfox data normalization.
 *   Example Usage: total / count in average computations.
 *
 * - '%': Modulus operator, returns remainder of division of first operand by the second.
 *   Classifications: ECMAScript MultiplicativeExpression, numeric operation per ToNumber.
 *   Identifiers: lowercase: 'modulus', camelCase: 'modulus', snake_case: 'modulus_op', ALL_CAP: 'MODULUS_OP', cache key: 'op:%:exprId'.
 *   Model Identifier Format: '%-{exprType}-{timestamp}'.
 *   Variations and Use Cases: cyclic operations; in Trakfox pagination or DnDHubs animation loops.
 *   Example Usage: index % length in carousel implementations.
 *
 * - '**': Exponentiation operator, raises first operand to the power of the second.
 *   Classifications: ECMAScript ExponentiationExpression, numeric operation per ToNumber.
 *   Identifiers: lowercase: 'power', camelCase: 'exponentiation', snake_case: 'power_op', ALL_CAP: 'POWER_OP', cache key: 'op:**:exprId'.
 *   Model Identifier Format: '**-{exprType}-{timestamp}'.
 *   Variations and Use Cases: exponential calculations; in HealthOrb growth models or DnDHubs physics simulations.
 *   Example Usage: base ** exponent in scaling algorithms.
 */
export type CoreArithmeticOperator = '+' | '-' | '*' | '/' | '%' | '**';
export type CustomArithmeticOperator = string & { __arithmeticOperator?: 'CustomArithmeticOperator' };
export type ArithmeticOperatorTaxonomy = CoreArithmeticOperator | CustomArithmeticOperator;