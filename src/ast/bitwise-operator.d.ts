/**
 * Union type representing BitwiseOperator in the DOMSpec ecosystem.
 * This taxonomy defines bitwise operators in TypeScript/JavaScript, used for manipulating 32-bit integers in low-level operations, bitmasks, or flags within configurations and utilities across platforms like Trakfox and DnDHubs. It aligns with ECMAScript standards for bitwise operator precedence and semantics, ensuring consistent handling in performance-critical scenarios. Usage notes: Operators are binary except for '~' (included here for completeness as a unary bitwise operator); suitable for bitflag systems, permission checks, or compact data encoding. Custom operators can be defined as strings with a branded type for extensibility.
 *
 * - '&': Bitwise AND operator, performs a boolean AND on each bit of two 32-bit integers.
 *   Classifications: ECMAScript BinaryExpression, bitwise operator per ToInt32 spec.
 *   Identifiers: lowercase: 'and', camelCase: 'bitwiseAnd', snake_case: 'bitwise_and', ALL_CAP: 'BITWISE_AND', cache key: 'op:&:exprId'.
 *   Model Identifier Format: '&-{exprType}-{timestamp}' (kebab-case for storage in databases like PostgreSQL).
 *   Variations and Use Cases: used for masking bits; in Trakfox permission systems or DnDHubs game state flags.
 *   Example Usage: permissions & flag in access control checks.
 *
 * - '|': Bitwise OR operator, performs a boolean OR on each bit of two 32-bit integers.
 *   Classifications: ECMAScript BinaryExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'or', camelCase: 'bitwiseOr', snake_case: 'bitwise_or', ALL_CAP: 'BITWISE_OR', cache key: 'op:|:exprId'.
 *   Model Identifier Format: '|-{exprType}-{timestamp}'.
 *   Variations and Use Cases: combining flags; in HealthOrb DHIS2 data aggregation or Trakfox feature toggles.
 *   Example Usage: state | flag in feature flag systems.
 *
 * - '^': Bitwise XOR operator, performs a boolean XOR on each bit of two 32-bit integers.
 *   Classifications: ECMAScript BinaryExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'xor', camelCase: 'bitwiseXor', snake_case: 'bitwise_xor', ALL_CAP: 'BITWISE_XOR', cache key: 'op:^:exprId'.
 *   Model Identifier Format: '^-{exprType}-{timestamp}'.
 *   Variations and Use Cases: toggling bits; in DnDHubs game mechanics or Trakfox state diffs.
 *   Example Usage: flags ^ toggle in state mutation logic.
 *
 * - '<<': Left shift operator, shifts bits of the first operand left by the second operand’s count.
 *   Classifications: ECMAScript ShiftExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'leftshift', camelCase: 'leftShift', snake_case: 'left_shift', ALL_CAP: 'LEFT_SHIFT', cache key: 'op:<<:exprId'.
 *   Model Identifier Format: '<<-{exprType}-{timestamp}'.
 *   Variations and Use Cases: multiplying by powers of 2; in Trakfox data encoding or DnDHubs rendering optimizations.
 *   Example Usage: value << 2 in bitfield calculations.
 *
 * - '>>': Signed right shift operator, shifts bits right, preserving the sign bit.
 *   Classifications: ECMAScript ShiftExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'rightshift', camelCase: 'signedRightShift', snake_case: 'signed_right_shift', ALL_CAP: 'SIGNED_RIGHT_SHIFT', cache key: 'op:>>:exprId'.
 *   Model Identifier Format: '>>-{exprType}-{timestamp}'.
 *   Variations and Use Cases: dividing by powers of 2; in HealthOrb analytics or Trakfox compression.
 *   Example Usage: value >> 1 in integer division.
 *
 * - '>>>': Unsigned right shift operator, shifts bits right, filling with zeros.
 *   Classifications: ECMAScript ShiftExpression, bitwise operator per ToInt32.
 *   Identifiers: lowercase: 'unsignedrightshift', camelCase: 'unsignedRightShift', snake_case: 'unsigned_right_shift', ALL_CAP: 'UNSIGNED_RIGHT_SHIFT', cache key: 'op:>>>:exprId'.
 *   Model Identifier Format: '>>>-{exprType}-{timestamp}'.
 *   Variations and Use Cases: unsigned division; in DnDHubs graphics or Trakfox data processing.
 *   Example Usage: value >>> 1 in unsigned bit operations.
 *
 */
export type CoreBitwiseOperator = '&' | '|' | '^' | '<<' | '>>' | '>>>';
export type CustomBitwiseOperator = string & { __bitwiseOperator?: 'CustomBitwiseOperator' };
export type BitwiseOperatorTaxonomy = CoreBitwiseOperator | CustomBitwiseOperator;