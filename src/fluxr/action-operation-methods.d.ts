/**
 * @file packages/dndhub/taxonomy/src/fluxr/fetchr-operation.ts
 * @package @dndhub/taxonomy
 * @layer L1 — Contracts & Interfaces (taxonomy — types only, zero runtime)
 *
 * ActionOperationMethodTaxonomy — Phase C0 addition.
 * 
 *
 * ⚠️  INTERNAL TO FETCHR — never in public API signatures.
 * From v2.2 handover: "FetchrOperationMethodTaxonomy resolution is INTERNAL to
 * fetchr — never in public API signatures."
 *
 * Used by:
 *   @fluxr/fast (L9)     — AST node builders use this for operation kind
 *   @fluxr/fetchr (L21)  — Internal dispatch routing
 *
 * NOT used in:
 *   Any exported function signature of @fluxr/fetchr public API
 *   ActionStatement (uses ActionVerbTaxonomy from @trakrr/types instead)
 * 
 * Union type representing FetchrOperationMethodTaxonomy in the DOMSpec ecosystem.
 * This taxonomy defines the operation methods for data fetching within the Trakfox ecosystem,
 * aligning with GraphQL operation types and RESTful interaction patterns. It supports
 * querying, mutating, and subscribing to data, enabling seamless integration with Trakfox,
 * HealthOrb DHIS2, and DnDHubs platforms. The taxonomy is extensible via CustomFetchrOperationMethod
 * for organization-specific operation methods.
 *
 * - 'query': Represents a read-only data retrieval operation.
 *   Classifications: Aligns with GraphQL query operations, REST GET methods, ISO 20022 data retrieval standards.
 *   Identifiers: lowercase: 'query', camelCase: 'queryOperation', snake_case: 'query_operation', ALL_CAP: 'QUERY', cache key: 'operation:query:resourceId'.
 *   Model Identifier Format: 'query-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 *   Variations and Use Cases: Synonym: 'read'; used in Trakfox for fetching user profiles or HealthOrb DHIS2 for retrieving patient records.
 *   @example
 *   ```graphql
 *   query GetUser($id: ID!) {
 *     user(id: $id) { name, email }
 *   }
 *   ```
 *   Example: GET /api/users/{id} in Trakfox to retrieve user details.
 *
 */
export type ActionOperationMethodTaxonomy = 'query' | 'mutation' | 'subscription';
