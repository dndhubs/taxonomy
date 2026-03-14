/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/action/action-runtime-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ActionRuntimeTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ActionRuntimeTaxonomy
 * Union type representing ActionRuntimeTaxonomy in the DNDHUBS DOMSpec ecosystem.
 * Defines runtime environments and contexts for actions across DNDHUBS platforms, including Trakfox, HealthOrb DHIS2, and @framr/routr integrations.
 * Supports extension via CustomActionRuntime for user-defined runtime contexts.
 *
 * - 'navigation': Represents navigation-specific actions, such as location changes or history management.
 * @alias navigationAction
 * Classifications: Aligns with W3C Navigation Timing API and RESTful resource standards.
 * Identifiers: lowercase: 'navigation', camelCase: 'navigationAction', snake_case: 'navigation_action', ALL_CAP: 'NAVIGATION', cache key: 'group:navigation:resourceId'.
 * Model Identifier Format: 'navigation-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'nav'; used in Trakfox for browser history updates or @framr/routr location changes.
 * @example
 * POST /api/navigation for updating browser location in Trakfox.
 *
 * - 'router': Represents higher-order router actions, such as global navigation management.
 * Classifications: Aligns with @framr/routr standards for routing.
 * Identifiers: lowercase: 'router', camelCase: 'routerAction', snake_case: 'router_action', ALL_CAP: 'ROUTER', cache key: 'group:router:resourceId'.
 * Model Identifier Format: 'router-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in @framr/routr for global navigation state management.
 * @example
 * GET /api/router for retrieving global navigation state in @framr/routr.
 *
 * - 'client': Represents browser or client-side actions, such as UI preferences or local storage operations.
 * Classifications: Aligns with WHATWG HTML Living Standard for client-side storage.
 * Identifiers: lowercase: 'client', camelCase: 'clientAction', snake_case: 'client_action', ALL_CAP: 'CLIENT', cache key: 'group:client:resourceId'.
 * Model Identifier Format: 'client-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'browser'; used in Trakfox for local storage management.
 * @example
 * POST /api/client for saving UI preferences in Trakfox.
 *
 * - 'server': Represents server-side actions, such as API operations or database writes.
 * Classifications: Aligns with RESTful API standards and OpenAPI specifications.
 * Identifiers: lowercase: 'server', camelCase: 'serverAction', snake_case: 'server_action', ALL_CAP: 'SERVER', cache key: 'group:server:resourceId'.
 * Model Identifier Format: 'server-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in HealthOrb DHIS2 for server-side data processing.
 * @example
 * POST /api/server for database writes in HealthOrb DHIS2.
 *
 * - 'edge': Represents edge or worker-based actions, such as caching or prefetching.
 * Classifications: Aligns with Cloudflare Workers and edge computing standards.
 * Identifiers: lowercase: 'edge', camelCase: 'edgeAction', snake_case: 'edge_action', ALL_CAP: 'EDGE', cache key: 'group:edge:resourceId'.
 * Model Identifier Format: 'edge-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in Trakfox for edge caching optimizations.
 * @example
 * GET /api/edge for prefetching resources in Trakfox.
 *
 * - 'auth': Represents security or authentication-related actions, such as token generation or role checks.
 * Classifications: Aligns with OAuth 2.0 and OpenID Connect standards.
 * Identifiers: lowercase: 'auth', camelCase: 'authAction', snake_case: 'auth_action', ALL_CAP: 'AUTH', cache key: 'group:auth:resourceId'.
 * Model Identifier Format: 'auth-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'authentication'; used in Trakfox for user login flows.
 * @example
 * POST /api/auth for token generation in Trakfox.
 *
 * - 'analytics': Represents metrics or logging actions, such as tracking or audit logging.
 * Classifications: Aligns with OpenTelemetry standards for observability.
 * Identifiers: lowercase: 'analytics', camelCase: 'analyticsAction', snake_case: 'analytics_action', ALL_CAP: 'ANALYTICS', cache key: 'group:analytics:resourceId'.
 * Model Identifier Format: 'analytics-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in HealthOrb DHIS2 for tracking user interactions.
 * @example
 * POST /api/analytics for logging user actions in HealthOrb DHIS2.
 *
 * - 'ai': Represents AI or tool-specific actions, such as prompt processing or result handling.
 * Classifications: Aligns with AI service integration standards (e.g., xAI API).
 * Identifiers: lowercase: 'ai', camelCase: 'aiAction', snake_case: 'ai_action', ALL_CAP: 'AI', cache key: 'group:ai:resourceId'.
 * Model Identifier Format: 'ai-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in Trakfox for AI-driven recommendations.
 * @example
 * POST /api/ai for processing AI prompts in Trakfox.
 *
 * - 'universal': Represents cross-runtime actions, such as configuration or workflow management.
 * Classifications: Aligns with cross-platform standards for configuration.
 * Identifiers: lowercase: 'universal', camelCase: 'universalAction', snake_case: 'universal_action', ALL_CAP: 'UNIVERSAL', cache key: 'group:universal:resourceId'.
 * Model Identifier Format: 'universal-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in DNDHUBS for platform-agnostic configurations.
 * @example
 * GET /api/universal for retrieving shared configurations in DNDHUBS.
 *
 * - 'build': Represents build-time actions, such as manifest generation.
 * Classifications: Aligns with Webpack and Vite build standards.
 * Identifiers: lowercase: 'build', camelCase: 'buildAction', snake_case: 'build_action', ALL_CAP: 'BUILD', cache key: 'group:build:resourceId'.
 * Model Identifier Format: 'build-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in Trakfox for generating build manifests.
 * @example
 * POST /api/build for generating manifests in Trakfox.
 *
 * - 'test': Represents testing-related actions, such as mock generation.
 * Classifications: Aligns with Jest and Vitest testing standards.
 * Identifiers: lowercase: 'test', camelCase: 'testAction', snake_case: 'test_action', ALL_CAP: 'TEST', cache key: 'group:test:resourceId'.
 * Model Identifier Format: 'test-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in DNDHUBS for automated testing mocks.
 * @example
 * POST /api/test for creating test mocks in DNDHUBS.
 *
 * - 'deploy': Represents deployment-related actions, such as PWA configuration.
 * Classifications: Aligns with PWA and CI/CD standards.
 * Identifiers: lowercase: 'deploy', camelCase: 'deployAction', snake_case: 'deploy_action', ALL_CAP: 'DEPLOY', cache key: 'group:deploy:resourceId'.
 * Model Identifier Format: 'deploy-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in Trakfox for PWA deployments.
 * @example
 * POST /api/deploy for deploying PWA configs in Trakfox.
 *
 * - 'mobile': Represents mobile or hybrid platform-specific actions, such as platform preferences.
 * Classifications: Aligns with mobile platform standards (e.g., iOS, Android).
 * Identifiers: lowercase: 'mobile', camelCase: 'mobileAction', snake_case: 'mobile_action', ALL_CAP: 'MOBILE', cache key: 'group:mobile:resourceId'.
 * Model Identifier Format: 'mobile-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in Trakfox for mobile app integrations.
 * @example
 * GET /api/mobile for retrieving mobile preferences in Trakfox.
 *
 * - 'hybrid': Represents actions in hybrid environments, such as Electron or React Native.
 * Classifications: Aligns with Electron and React Native standards.
 * Identifiers: lowercase: 'hybrid', camelCase: 'hybridAction', snake_case: 'hybrid_action', ALL_CAP: 'HYBRID', cache key: 'group:hybrid:resourceId'.
 * Model Identifier Format: 'hybrid-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in DNDHUBS for cross-platform desktop/mobile apps.
 * @example
 * POST /api/hybrid for configuring hybrid app settings in DNDHUBS.
 */
export type ActionRuntimeTaxonomy = CoreActionRuntime | CustomActionRuntime;
export type CoreActionRuntime =
  'route' |       // Route-specific (e.g., manifests, portals)
  'router' |      // Higher-order router (e.g., global nav in @framr/routr)
  'client' |      // Browser/client-side (e.g., UI prefs, local storage)
  'server' |      // Server-side (e.g., API ops, db writes)
  'edge' |        // Edge (e.g., caching, prefetch)
  'worker' |      // Worker (e.g., caching, prefetch)
  'auth' |        // Security/auth (e.g., tokens, roles)
  'analytics' |   // Metrics/logging (e.g., tracking, audits)
  'ai' |          // AI/tool-specific (e.g., prompts, results)
  'universal' |   // Cross-runtime (e.g., config, workflows)
  'build' |       // Build-time (e.g., manifests generation)
  'test' |        // Testing (e.g., mocks)
  'deploy' |      // Deployment (e.g., PWA configs)
  'mobile' |      // Mobile/hybrid (e.g., platform prefs)
  'hybrid' |      // Mixed (e.g., offline sync)
  'auth' |
  'menu' | 
  'navigation' |
  'unknown';      // Fallback
export type CustomActionRuntime = string & { __actionRuntime?: 'CustomActionRuntime' };