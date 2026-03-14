/**
 * @see https: *github.com/dndhubs/taxonomy/blob/main/eviction-granularity-taxonomy.d.ts
 * @see https: *github.com/dndhubs/taxonomy/wiki/EvictionGranularityTaxonomy
 * @see https: *github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20EvictionGranularityTaxonomy
 * Union type representing EvictionGranularityTaxonomy in the DOMSpec ecosystem.
 * Defines granularity levels for eviction processes used across DNDHUBS platforms, including caching and data management in Trakfox and HealthOrb DHIS2 integrations.
 * Supports extension via CustomEvictionGranularity for user-defined granularity levels.
 *
 * - 'item': Represents eviction at the individual item level.
 * @alias single
 * Classifications: Aligns with fine-grained cache eviction standards in systems like Redis or Memcached.
 * Identifiers: lowercase: 'item', camelCase: 'itemGranularity', snake_case: 'item_granularity', ALL_CAP: 'ITEM', cache key: 'group:item:resourceId'.
 * Model Identifier Format: 'item-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'single'; used for precise, targeted evictions in DNDHUBS marketplace APIs.
 * @example
 * DELETE /api/cache/evict?granularity=item&id={id} for removing a specific cache entry in Trakfox.
 *
 * - 'batch': Represents eviction of multiple items in a batch operation.
 * Classifications: Aligns with bulk operation standards in databases like Cassandra or DynamoDB batch deletes.
 * Identifiers: lowercase: 'batch', camelCase: 'batchGranularity', snake_case: 'batch_granularity', ALL_CAP: 'BATCH', cache key: 'group:batch:resourceId'.
 * Model Identifier Format: 'batch-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'group'; applied in mass data purging for HealthOrb DHIS2 compliance tasks.
 * @example
 * POST /api/cache/evict/batch?granularity=batch for evicting a group of items in DataOrb.
 *
 * - 'tier': Represents eviction at the storage tier or layer level.
 * Classifications: Aligns with multi-tier storage management in cloud systems like AWS Glacier or Azure Blob tiers.
 * Identifiers: lowercase: 'tier', camelCase: 'tierGranularity', snake_case: 'tier_granularity', ALL_CAP: 'TIER', cache key: 'group:tier:resourceId'.
 * Model Identifier Format: 'tier-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'layer'; used in hierarchical storage eviction for Trakfox data archiving.
 * @example
 * PATCH /api/storage/evict?tier={tierName}&granularity=tier for clearing an entire storage tier in Trakfox.
 * 
 * 'object' (Object/Key-Level Eviction for Blob/Storage Drivers)
 * Classifications: Aligns with object storage standards like S3/GCS.
 * Identifiers: lowercase: 'object', camelCase: 'objectGranularity', snake_case: 'object_granularity', ALL_CAP: 'OBJECT', cache key: 'group:object:resourceId'.
 * Model Identifier Format: 'object-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'blob'; used in asset management for DNDHUBS storage.
 * @example DELETE /api/storage/evict?granularity=object&key={key} for removing blobs in HealthOrb.
 * 
 * 'partition' (Partition/Shard-Level Eviction for Distributed/Messaging Drivers)
 * Classifications: Aligns with distributed DB standards like Kafka/Cassandra.
 * Identifiers: lowercase: 'partition', camelCase: 'partitionGranularity', snake_case: 'partition_granularity', ALL_CAP: 'PARTITION', cache key: 'group:partition:resourceId'.
 * Model Identifier Format: 'partition-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'shard'; used in streaming for DataOrb events.
 * @example POST /api/streams/evict?granularity=partition&partition={id} for Kafka partitions.
 * 
 * 'page' (Page/Block-Level Eviction for Memory/Disk/DB Drivers)
 * Classifications: Aligns with DB/memory standards like PostgreSQL buffers.
 * Identifiers: lowercase: 'page', camelCase: 'pageGranularity', snake_case: 'page_granularity', ALL_CAP: 'PAGE', cache key: 'group:page:resourceId'.
 * Model Identifier Format: 'page-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'segment'; used in disk caching for Trakfox files.
 * @example PATCH /api/db/evict?granularity=page&address={addr} for buffer pages.
 * 
 * - 'table' (Table-Level Eviction for Full Table Invalidation)
 *  Classifications: Aligns with SQL DB standards like PostgreSQL/MySQL table caching.
 * Identifiers: lowercase: 'table', camelCase: 'tableGranularity', snake_case: 'table_granularity', ALL_CAP: 'TABLE', cache key: 'group:table:resourceId'.
 * Model Identifier Format: 'table-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'relation'; used in schema management for DataOrb tables.
 * @example DELETE /api/db/evict?granularity=table&table={name} for full table eviction.

 * - 'row' (Row-Level Eviction for Targeted Record Removal)
 * Classifications: Aligns with row-based SQL standards like InnoDB/PostgreSQL.
 * Identifiers: lowercase: 'row', camelCase: 'rowGranularity', snake_case: 'row_granularity', ALL_CAP: 'ROW', cache key: 'group:row:resourceId'.
 * Model Identifier Format: 'row-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'record'; used in transactional ops for DNDHUBS queries.
 * @example DELETE /api/db/evict?granularity=row&id={rowId} for specific row eviction.

 * - 'column' (Column-Level Eviction for Selective Field Management)
 * Classifications: Aligns with columnar SQL standards like Redshift/BigQuery.
 * Identifiers: lowercase: 'column', camelCase: 'columnGranularity', snake_case: 'column_granularity', ALL_CAP: 'COLUMN', cache key: 'group:column:resourceId'.
 * Model Identifier Format: 'column-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'field'; used in analytics for Trakfox metrics.
 * @example DELETE /api/db/evict?granularity=column&column={name} for field eviction.
 */
export type EvictionGranularityTaxonomy = CoreEvictionGranularity | CustomEvictionGranularity;
export type CoreEvictionGranularity = 'item' | 'batch' | 'tier' | 'object' | 'partition' | 'page' | 'table' | 'row' | 'column';
export type CustomEvictionGranularity = string & { __evictiongranularity?: 'EvictionGranularity' };