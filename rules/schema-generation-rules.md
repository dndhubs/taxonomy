## Schemas Interface for DOMSpec
### Naming Convention
- **Name Format**: Use PascalCase (e.g., `UserSchema`). Append `Schema` for JSON Schema compatibility.
- **Type Usage**: Always use `interface` for schema definitions, as per general best practices, to support extending and ensure clear hover information in IDEs.
- **Uniqueness**: Each schema name must be unique within the `@dndhubs/domspec` package to avoid naming conflicts.
- **Category Grouping**: Group schemas into categories (e.g., standard, json, identifier, number, entity, etc) to organize documentation and usage. Each schema should belong to a single category based on its primary function, placed in a corresponding sub-directory (e.g., `schema/json`, `schema/identifier`).

### Rules for Generation
- Generate JSON Schema objects for validation (e.g., AJV-compatible).
- Include JSDoc with schema purpose, validation rules, and @example for payloads. Add links to git, docs, and discussion.

- **Output Format**: Generate a single `interface` definition for each schema, prefixed with `export`. The interface should be self-contained, generic (where applicable), and reusable across DNDHUBS DOMSpec terminologies (e.g. Validation, Requests, Response etc).
- **JSDoc Comments**: Precede each schema interface with a comprehensive JSDoc comment block, following the schema documentation style for consistency:
  - **Links at Top**:
    - Git URL: Link to the source file, e.g., `@see https://github.com/dndhubs/domspec/blob/main/src/schema/[CATEGORY]/[FILE_NAME_EXT]`.
    - Documentation Page: Link to GitHub wiki, e.g., `@see https://github.com/dndhubs/domspec/wiki/[CAPITALIZE_NAME]`.
    - Discussion Placeholder: Placeholder for feedback, e.g., `@see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20[CAPITALIZE_NAME]`.
  - **Overall Description**: Summarize the schema’s purpose, its role in the DNDHUBS ecosystem (e.g., API validation, UI component typing), and any relevant standards (e.g., TypeScript, RESTful, JSON Schema).
  - **Parameters**: For generic schemas, describe each interface parameter using `@template` (e.g., `@template T - The schema interface`).
  - **Usage Examples**: Use `@example` to provide practical applications, such as type validation, transformations, API integrations, or UI scenarios in Trakfox or DataOrb.
  - **See Also**: Use `@see` to reference related schemas (e.g., `@see ./[CATEGORY]/[RELATED_FILE_NAME].d.ts`), built-in TypeScript types, or external standards when applicable.
  - Use JSDoc tags like `@example`, `@template`, `@see`, etc., for readability and IDE support.
- **Validation Support**: Ensure schemas support validation or type safety. Include consistent identifier formats for use in validation functions or caching (e.g., aligning with schemas’s `cache key` format).
- **Type/Interface Decision**: Always use `interface` for schemas, per general best practices. Avoid `types` unless explicitly required for unions, intersections, or mapped types.
- **Compatibility with Taxonomies**: Taxonomy-specific schemas (e.g., `TaxonomyUnion`, `BrandedTaxonomy`) must handle the `Core[Name]` and `Custom[Name]` structure, ensuring seamless integration with taxonomy definitions.
- **Extensibility**: Design schemas to be extensable with other schemas and built-in TypeScript types (e.g., `Pick`, `Partial`) to support complex type manipulations in the DNDHUBS ecosystem.
- **Example**:

  ```typescript
  /**
 * @see https://github.com/dndhubs/domspec/blob/main/src/schema/json/object.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ObjectSchema
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ObjectSchema

 * @file ObjectSchema
 * @description Defines a schema for a JSON object. This interface is a core component within the DNDHUBS DOMSpec ecosystem,
 * primarily used for creating JSON Schema objects that are compatible with validation libraries like AJV. It ensures
 * type safety and structural validation for data payloads, making it an essential tool for defining API request/response
 * bodies and other structured data within applications like Trakfox and DataOrb.
 *
 * @example
 * // Example: Defining a user profile schema for a Trakfox API endpoint.
 * import { JSONSchema, ObjectSchema } from './json/object.d.ts';
 *
 * interface UserProfileSchema extends ObjectSchema {
 * properties: {
 * name: { type: 'string'; },
 * age: { type: 'number'; }
 * },
 * required: ['name', 'age']
 * }
 *
 * // This schema can be used to validate a payload before processing,
 * // ensuring it adheres to the defined structure.
 * const userPayload = {
 * name: 'John Doe',
 * age: 30
 * };
 *
 * @see JSONSchema
 * @see ../core/Validation.d.ts
 */

  export interface ObjectSchema extends JSONSchema {
    type: "object";
  }
  ```