/**
 * @see https://github.com/dndhubs/taxonomy/blob/main/eviction-policy-taxonomy.d.ts
 * @see https://github.com/dndhubs/taxonomy/wiki/EvictionPolicyTaxonomy
 * @see https://github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20EvictionPolicyTaxonomy
 * Union type representing EvictionPolicyTaxonomy in the DOMSpec ecosystem.
 * Defines policies for data eviction used across DNDHUBS platforms, including caching mechanisms in Trakfox and data management in HealthOrb DHIS2 integrations.
 * Supports extension via CustomEvictionPolicy for user-defined policies.
 *
 * - 'priority': Represents priority-based eviction, where items are evicted based on assigned priorities.
 * @alias priorityqueue
 * Classifications: Aligns with priority queue standards in operating systems and caching libraries like Guava Cache.
 * Identifiers: lowercase: 'priority', camelCase: 'priorityPolicy', snake_case: 'priority_policy', ALL_CAP: 'PRIORITY', cache key: 'group:priority:resourceId'.
 * Model Identifier Format: 'priority-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'priority-queue'; used in task scheduling and cache management for DNDHUBS marketplace APIs.
 * @example
 * POST /api/cache/set?policy=priority&priorityLevel={level} for setting priority-based eviction in Trakfox.
 *
 * - 'adaptive': Represents adaptive eviction policies that adjust dynamically based on access patterns.
 * Classifications: Aligns with adaptive replacement cache (ARC) algorithms in systems like IBM's ARC patent and ZFS.
 * Identifiers: lowercase: 'adaptive', camelCase: 'adaptivePolicy', snake_case: 'adaptive_policy', ALL_CAP: 'ADAPTIVE', cache key: 'group:adaptive:resourceId'.
 * Model Identifier Format: 'adaptive-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'arc'; applied in self-tuning caches for HealthOrb DHIS2 data processing.
 * @example
 * GET /api/cache/stats?policy=adaptive for monitoring adaptive eviction performance in DataOrb.
 *
 * - 'tiered': Represents tiered eviction across multiple storage layers.
 * Classifications: Aligns with multi-tier storage policies in cloud providers like AWS S3 Intelligent-Tiering.
 * Identifiers: lowercase: 'tiered', camelCase: 'tieredPolicy', snake_case: 'tiered_policy', ALL_CAP: 'TIERED', cache key: 'group:tiered:resourceId'.
 * Model Identifier Format: 'tiered-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'multi-tier'; used in hierarchical storage for Trakfox archiving.
 * @example
 * PATCH /api/storage/migrate?policy=tiered for applying tiered eviction in Trakfox.
 *
 * - 'hybrid': Represents hybrid eviction combining multiple policies.
 * Classifications: Aligns with hybrid cache policies in frameworks like Caffeine or Redis hybrid modes.
 * Identifiers: lowercase: 'hybrid', camelCase: 'hybridPolicy', snake_case: 'hybrid_policy', ALL_CAP: 'HYBRID', cache key: 'group:hybrid:resourceId'.
 * Model Identifier Format: 'hybrid-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'combined'; enforced in mixed workload environments for DNDHUBS integrations.
 * @example
 * POST /api/cache/configure?policy=hybrid&subPolicies={list} for setting up hybrid eviction in Trakfox.
 *
 * - 'regional': Represents region-based eviction for distributed systems.
 * Classifications: Aligns with geo-redundant storage policies in Azure or GCP regional eviction rules.
 * Identifiers: lowercase: 'regional', camelCase: 'regionalPolicy', snake_case: 'regional_policy', ALL_CAP: 'REGIONAL', cache key: 'group:regional:resourceId'.
 * Model Identifier Format: 'regional-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'geo-based'; used in global data distribution for HealthOrb DHIS2.
 * @example
 * DELETE /api/data/evict?policy=regional&region={code} for regional eviction in DataOrb.
 *
 * - 'temporal': Represents time-based eviction policies.
 * Classifications: Aligns with temporal locality principles in caching algorithms like LRU or FIFO.
 * Identifiers: lowercase: 'temporal', camelCase: 'temporalPolicy', snake_case: 'temporal_policy', ALL_CAP: 'TEMPORAL', cache key: 'group:temporal:resourceId'.
 * Model Identifier Format: 'temporal-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'time-based'; applied in session management for Trakfox user data.
 * @example
 * GET /api/sessions/expire?policy=temporal for temporal eviction of sessions in Trakfox.
 *
 * - 'mlguided': Represents machine learning-guided eviction policies.
 * Classifications: Aligns with ML-based cache optimization in research like Google's ML for cache eviction or ACM papers on predictive caching.
 * Identifiers: lowercase: 'mlguided', camelCase: 'mlguidedPolicy', snake_case: 'ml_guided_policy', ALL_CAP: 'MLGUIDED', cache key: 'group:mlguided:resourceId'.
 * Model Identifier Format: 'mlguided-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'ai-driven'; used in predictive analytics for DNDHUBS high-traffic APIs.
 * @example
 * POST /api/ml/evict?policy=mlguided for ML-guided eviction in Trakfox.
 */
export type EvictionPolicyTaxonomy = CoreEvictionPolicy | CustomEvictionPolicy;
export type CoreEvictionPolicy = 'priority' | 'adaptive' | 'tiered' | 'hybrid' | 'regional' | 'temporal' | 'mlguided';
export type CustomEvictionPolicy = string & { __evictionpolicy?: 'CustomEvictionPolicy' };