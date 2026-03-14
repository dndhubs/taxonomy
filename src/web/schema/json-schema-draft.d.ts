/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/schema/schema-draft-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/SchemaDraftTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20SchemaDraftTaxonomy
 * Union type representing SchemaDraftTaxonomy in the DOMSpec ecosystem.
 * Defines the URIs for JSON Schema drafts used for schema validation across DNDHUBS platforms, including Trakfox and HealthOrb DHIS2 integrations.
 * Supports extension via CustomSchemaDraft for future or custom draft URIs.
 *
 * - 'https://json-schema.org/draft/2020-12/schema': Represents the JSON Schema Draft 2020-12.
 * @alias draft-2020-12
 * Classifications: Aligns with JSON Schema standards from json-schema.org, IETF-related specifications.
 * Identifiers: lowercase: 'https://json-schema.org/draft/2020-12/schema', camelCase: 'jsonSchemaDraft202012', snake_case: 'json_schema_draft_2020_12', ALL_CAP: 'JSON_SCHEMA_DRAFT_2020_12', cache key: 'schema:draft:2020-12:instanceId'.
 * Model Identifier Format: 'schema-draft-2020-12-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonyms: 'draft-2020-12', '2020-12'; used in modern API validations requiring OpenAPI compatibility, such as Trakfox marketplace schemas or HealthOrb data models. Released on June 16, 2022, with breaking changes for better integration with OpenAPI, including updates to core, validation, and relative JSON pointer specifications.
 * @example
 * const schema = { $schema: 'https://json-schema.org/draft/2020-12/schema', type: 'object', properties: { name: { type: 'string' } } };
 *
 * - 'http://json-schema.org/draft-07/schema#': Represents the JSON Schema Draft 7.
 * @alias draft-07
 * Classifications: Aligns with JSON Schema standards from json-schema.org, IETF-related specifications.
 * Identifiers: lowercase: 'http://json-schema.org/draft-07/schema#', camelCase: 'jsonSchemaDraft07', snake_case: 'json_schema_draft_07', ALL_CAP: 'JSON_SCHEMA_DRAFT_07', cache key: 'schema:draft:07:instanceId'.
 * Model Identifier Format: 'schema-draft-07-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonyms: 'draft-07', 'draft7'; legacy use in APIs predating 2019-09 drafts, such as early Trakfox integrations or HealthOrb DHIS2 compatibilities. Released on March 19, 2018, with features like json-schema, validation, hyperschema, and relative JSON pointer; updated for bugfixes without functional changes.
 * @example
 * const schema = { $schema: 'http://json-schema.org/draft-07/schema#', type: 'object', properties: { name: { type: 'string' } } };
 *
 * - 'http://json-schema.org/draft-04/schema#': Represents the JSON Schema Draft 4.
 * @alias draft-04
 * Classifications: Aligns with JSON Schema standards from json-schema.org, IETF-related specifications.
 * Identifiers: lowercase: 'http://json-schema.org/draft-04/schema#', camelCase: 'jsonSchemaDraft04', snake_case: 'json_schema_draft_04', ALL_CAP: 'JSON_SCHEMA_DRAFT_04', cache key: 'schema:draft:04:instanceId'.
 * Model Identifier Format: 'schema-draft-04-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonyms: 'draft-04', 'draft4'; used in legacy systems or for backward compatibility in DNDHUBS ecosystem, such as older HealthOrb DHIS2 data validations. Released on January 31, 2013, including core schema, validation, hyper-schema, and json-ref specifications.
 * @example
 * const schema = { $schema: 'http://json-schema.org/draft-04/schema#', type: 'object', properties: { name: { type: 'string' } } };
 */
export type JSONSchemaDraftTaxonomy = JSONCoreSchemaDraft | JSONCustomSchemaDraft;
export type JSONCoreSchemaDraft = "https://json-schema.org/draft/2020-12/schema" | "http://json-schema.org/draft-07/schema#" | "http://json-schema.org/draft-04/schema#";
export type JSONCustomSchemaDraft = string & { __schemaDraft?: 'CustomSchemaDraft' };