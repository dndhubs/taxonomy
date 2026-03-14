/**
 * @package @dndhub/taxonomy
 * @layer L1 — Contracts & Interfaces (taxonomy — types only, zero runtime)
 *
 * StreamOperationMethodTaxonomy — Phase C0 addition.
 *
 * - 'mutation': Represents a data modification operation, typically creating, updating, or deleting resources.
 *   Classifications: Aligns with GraphQL mutation operations, REST POST/PUT/DELETE methods, SCOR supply chain update standards.
 *   Identifiers: lowercase: 'mutation', camelCase: 'mutationOperation', snake_case: 'mutation_operation', ALL_CAP: 'MUTATION', cache key: 'operation:mutation:resourceId'.
 *   Model Identifier Format: 'mutation-{resourceType}-{timestamp}'.
 *   Variations and Use Cases: Synonym: 'write'; used in DnDHubs for updating marketplace listings or Trakfox for modifying cart items.
 *   @example
 *   ```graphql
 *   mutation UpdateCart($cartId: ID!, $items: [ItemInput!]!) {
 *     updateCart(cartId: $cartId, items: $items) { total }
 *   }
 *   ```
 *   Example: POST /api/cart/{cartId} in Trakfox to update cart contents.
 *
 * - 'subscription': Represents a real-time data subscription operation for receiving updates.
 *   Classifications: Aligns with GraphQL subscription operations, WebSocket-based real-time protocols, ISO 20022 event-driven messaging.
 *   Identifiers: lowercase: 'subscription', camelCase: 'subscriptionOperation', snake_case: 'subscription_operation', ALL_CAP: 'SUBSCRIPTION', cache key: 'operation:subscription:resourceId'.
 *   Model Identifier Format: 'subscription-{resourceType}-{timestamp}'.
 *   Variations and Use Cases: Synonym: 'stream'; used in Trakfox for real-time analytics dashboards or HealthOrb DHIS2 for live patient data updates.
 *   @example
 *   ```graphql
 *   subscription OnOrderUpdate($orderId: ID!) {
 *     orderUpdated(orderId: $orderId) { status }
 *   }
 *   ```
 *   Example: WebSocket subscription in Trakfox for real-time order status updates.
 */
export type StreamOperationMethodTaxonomy = 'voice' | 'multimodal';
