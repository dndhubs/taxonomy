/**
 * @see https://github.com/dndhubs/taxonomy/blob/main/json-schema-type-taxonomy.ts
 * @see https://github.com/dndhubs/taxonomy/wiki/JSONSchemaTypeTaxonomy
 * @see https://github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20JSONSchemaTypeTaxonomy
 * Union type representing JSONSchemaTypeTaxonomy in the DOMSpec ecosystem.
 * Defines the possible type keywords for JSON Schemas used across DNDHUBS platforms, including Trakfox and HealthOrb DHIS2 integrations.
 * Aligns with JSON Schema standards (e.g., draft 2020-12) for data validation, API definitions, and type safety in RESTful services.
 * Supports extension via CustomJSONSchemaType for user-defined or vendor-specific types.
 *
 * - 'object': Represents a structured object with properties in JSON Schema.
 * @alias record
 * Classifications: JSON Schema core type, aligns with RESTful resource representations and ISO/IEC 2382.
 * Identifiers: lowercase: 'object', camelCase: 'objectType', snake_case: 'object_type', ALL_CAP: 'OBJECT', cache key: 'schema:type:object:{schemaId}'.
 * Model Identifier Format: 'object-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Synonyms: 'map', 'dict'; used in DNDHUBS marketplace APIs for complex payloads like user data or product details; essential for HealthOrb DHIS2 data models.
 * @example
 * POST /api/users - Schema: { type: 'object', properties: { id: { type: 'string' }, name: { type: 'string' } } } for creating user resources in Trakfox.
 *
 * - 'array': Represents an ordered collection of values in JSON Schema.
 * Classifications: JSON Schema core type, aligns with array structures in programming standards.
 * Identifiers: lowercase: 'array', camelCase: 'arrayType', snake_case: 'array_type', ALL_CAP: 'ARRAY', cache key: 'schema:type:array:{schemaId}'.
 * Model Identifier Format: 'array-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for lists like product inventories or user roles in DNDHUBS ecosystem; integrates with Trakfox pagination APIs.
 * @example
 * GET /api/products - Schema: { type: 'array', items: { type: 'object' } } for retrieving lists in Trakfox marketplace.
 *
 * - 'string': Represents textual data in JSON Schema.
 * Classifications: JSON Schema primitive type, aligns with ISO 8859 for character encoding.
 * Identifiers: lowercase: 'string', camelCase: 'stringType', snake_case: 'string_type', ALL_CAP: 'STRING', cache key: 'schema:type:string:{schemaId}'.
 * Model Identifier Format: 'string-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for names, descriptions, or IDs in APIs; supports formats like date or email in HealthOrb integrations.
 * @example
 * POST /api/auth - Schema: { type: 'object', properties: { email: { type: 'string', format: 'email' } } } for authentication in DataOrb.
 *
 * - 'number': Represents numeric values, including integers and floats, in JSON Schema.
 * Classifications: JSON Schema primitive type, aligns with IEEE 754 for floating-point arithmetic.
 * Identifiers: lowercase: 'number', camelCase: 'numberType', snake_case: 'number_type', ALL_CAP: 'NUMBER', cache key: 'schema:type:number:{schemaId}'.
 * Model Identifier Format: 'number-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for prices, quantities, or metrics in DNDHUBS marketplace; note: superset of 'integer'.
 * @example
 * PATCH /api/products/{id} - Schema: { type: 'object', properties: { price: { type: 'number' } } } for updating product prices in Trakfox.
 *
 * - 'boolean': Represents true or false values in JSON Schema.
 * Classifications: JSON Schema primitive type, aligns with logical boolean standards.
 * Identifiers: lowercase: 'boolean', camelCase: 'booleanType', snake_case: 'boolean_type', ALL_CAP: 'BOOLEAN', cache key: 'schema:type:boolean:{schemaId}'.
 * Model Identifier Format: 'boolean-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for flags like active status or permissions in user models.
 * @example
 * GET /api/users/{id} - Schema: { type: 'object', properties: { isActive: { type: 'boolean' } } } for user status in HealthOrb DHIS2.
 *
 * - 'null': Represents the absence of value in JSON Schema.
 * Classifications: JSON Schema primitive type, aligns with nullability in data modeling.
 * Identifiers: lowercase: 'null', camelCase: 'nullType', snake_case: 'null_type', ALL_CAP: 'NULL', cache key: 'schema:type:null:{schemaId}'.
 * Model Identifier Format: 'null-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for optional fields or reset values in APIs.
 * @example
 * DELETE /api/sessions - Schema: { type: 'null' } for void responses in Trakfox auth flows.
 *
 * - 'integer': Represents whole numbers in JSON Schema.
 * Classifications: JSON Schema primitive type, subset of 'number', aligns with integer standards in mathematics.
 * Identifiers: lowercase: 'integer', camelCase: 'integerType', snake_case: 'integer_type', ALL_CAP: 'INTEGER', cache key: 'schema:type:integer:{schemaId}'.
 * Model Identifier Format: 'integer-{schemaType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 * Variations and Use Cases: Used for counts, IDs, or ages; stricter than 'number' for validation.
 * @example
 * POST /api/orders - Schema: { type: 'object', properties: { quantity: { type: 'integer' } } } for order quantities in DNDHUBS e-commerce.
 */
export type JSONSchemaTypeTaxonomy = CoreJSONSchemaType | CoreJSONSchemaType[];
export type CoreJSONSchemaType = "object" | "array" | "string" | "number" | "boolean" | "null" | "integer";
