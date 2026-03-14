/**
 * @see https://github.com/dndhubs/taxonomy/blob/main/eviction-reason-taxonomy.d.ts
 * @see https://github.com/dndhubs/taxonomy/wiki/EvictionReasonTaxonomy
 * @see https://github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20EvictionReasonTaxonomy
 * Union type representing EvictionReasonTaxonomy in the DOMSpec ecosystem.
 * Defines reasons for data eviction used across DNDHUBS platforms, including caching mechanisms in Trakfox and data management in HealthOrb DHIS2 integrations.
 * Supports extension via CustomEvictionReason for user-defined eviction reasons.
 *
 * - 'ttl': Represents eviction due to time-to-live expiration.
 * @alias expiration
 * Classifications: Aligns with caching standards like Redis TTL and HTTP cache-control directives.
 * Identifiers: lowercase: 'ttl', camelCase: 'ttlEviction', snake_case: 'ttl_eviction', ALL_CAP: 'TTL', cache key: 'group:ttl:resourceId'.
 * Model Identifier Format: 'ttl-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'expiration'; used in timed caching for session data in DNDHUBS marketplace APIs.
 * @example
 * POST /api/cache/evict?reason=ttl for expiring outdated user sessions in Trakfox.
 *
 * - 'compaction': Represents eviction during data compaction processes.
 * Classifications: Aligns with database optimization standards like Apache Cassandra compaction strategies.
 * Identifiers: lowercase: 'compaction', camelCase: 'compactionEviction', snake_case: 'compaction_eviction', ALL_CAP: 'COMPACTION', cache key: 'group:compaction:resourceId'.
 * Model Identifier Format: 'compaction-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used in storage optimization for HealthOrb DHIS2 data aggregates.
 * @example
 * PATCH /api/data/compact for triggering compaction-based eviction in DataOrb.
 *
 * - 'rebalancing': Represents eviction for load rebalancing across nodes.
 * Classifications: Aligns with distributed systems standards like Kubernetes pod eviction policies.
 * Identifiers: lowercase: 'rebalancing', camelCase: 'rebalancingEviction', snake_case: 'rebalancing_eviction', ALL_CAP: 'REBALANCING', cache key: 'group:rebalancing:resourceId'.
 * Model Identifier Format: 'rebalancing-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'load-balancing'; applied in cluster management for Trakfox scaling.
 * @example
 * POST /api/cluster/rebalance for evicting data during node redistribution in Trakfox.
 *
 * - 'compliance': Represents eviction to meet regulatory compliance requirements.
 * Classifications: Aligns with data privacy standards like GDPR data retention policies.
 * Identifiers: lowercase: 'compliance', camelCase: 'complianceEviction', snake_case: 'compliance_eviction', ALL_CAP: 'COMPLIANCE', cache key: 'group:compliance:resourceId'.
 * Model Identifier Format: 'compliance-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used for automated data purging in HealthOrb DHIS2 for sensitive health records.
 * @example
 * DELETE /api/data/purge?reason=compliance for removing non-compliant data in DataOrb.
 *
 * - 'size': Represents eviction based on storage size limits.
 * Classifications: Aligns with quota management in cloud storage like AWS S3 lifecycle policies.
 * Identifiers: lowercase: 'size', camelCase: 'sizeEviction', snake_case: 'size_eviction', ALL_CAP: 'SIZE', cache key: 'group:size:resourceId'.
 * Model Identifier Format: 'size-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'quota'; enforced in file storage for Trakfox user uploads.
 * @example
 * GET /api/storage/check?reason=size for monitoring and evicting oversized caches in Trakfox.
 *
 * - 'manual': Represents user-initiated or manual eviction.
 * Classifications: Aligns with administrative controls in systems like Docker container eviction.
 * Identifiers: lowercase: 'manual', camelCase: 'manualEviction', snake_case: 'manual_eviction', ALL_CAP: 'MANUAL', cache key: 'group:manual:resourceId'.
 * Model Identifier Format: 'manual-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used for debugging or maintenance in DNDHUBS admin panels.
 * @example
 * POST /api/admin/evict?reason=manual for manually clearing cache entries in Trakfox.
 *
 * - 'overflow': Represents eviction due to buffer or queue overflow.
 * Classifications: Aligns with networking standards like TCP buffer management.
 * Identifiers: lowercase: 'overflow', camelCase: 'overflowEviction', snake_case: 'overflow_eviction', ALL_CAP: 'OVERFLOW', cache key: 'group:overflow:resourceId'.
 * Model Identifier Format: 'overflow-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Applied in real-time data streams for HealthOrb DHIS2 event processing.
 * @example
 * PATCH /api/stream/handle?reason=overflow for managing overflow evictions in DataOrb.
 *
 * - 'replacement': Represents eviction for cache replacement algorithms (e.g., LRU).
 * Classifications: Aligns with cache eviction policies like Memcached LRU.
 * Identifiers: lowercase: 'replacement', camelCase: 'replacementEviction', snake_case: 'replacement_eviction', ALL_CAP: 'REPLACEMENT', cache key: 'group:replacement:resourceId'.
 * Model Identifier Format: 'replacement-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'lru'; used in high-performance caching for Trakfox queries.
 * @example
 * GET /api/cache/replace?reason=replacement for applying LRU eviction in Trakfox.
 *
 * - 'memory': Represents eviction due to memory pressure or limits.
 * Classifications: Aligns with OS-level memory management like Linux OOM killer policies.
 * Identifiers: lowercase: 'memory', camelCase: 'memoryEviction', snake_case: 'memory_eviction', ALL_CAP: 'MEMORY', cache key: 'group:memory:resourceId'.
 * Model Identifier Format: 'memory-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Enforced in containerized environments for DNDHUBS deployments.
 * @example
 * POST /api/resource/limit?reason=memory for evicting under memory constraints in Trakfox.
 *
 * - 'policy': Represents eviction enforced by custom or system policies.
 * Classifications: Aligns with policy-based management in systems like Istio eviction rules.
 * Identifiers: lowercase: 'policy', camelCase: 'policyEviction', snake_case: 'policy_eviction', ALL_CAP: 'POLICY', cache key: 'group:policy:resourceId'.
 * Model Identifier Format: 'policy-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Used for rule-based data lifecycle in HealthOrb DHIS2.
 * @example
 * PATCH /api/policy/enforce?reason=policy for policy-driven evictions in DataOrb.
 */
export type EvictionReasonTaxonomy = CoreEvictionReason | CustomEvictionReason;
export type CoreEvictionReason = 'ttl' | 'compaction' | 'rebalancing' | 'compliance' | 'size' | 'manual' | 'overflow' | 'replacement' | 'memory' | 'policy';
export type CustomEvictionReason = string & { __evictionreason?: 'EvictionReason' };