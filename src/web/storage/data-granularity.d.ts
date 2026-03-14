/**
 * @see https://github.com/dndhubs/taxonomy/blob/main/data-granularity-taxonomy.d.ts
 * @see https://github.com/dndhubs/taxonomy/wiki/DataGranularityTaxonomy
 * @see https://github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20DataGranularityTaxonomy
 * Union type representing DataGranularityTaxonomy in the DOMSpec ecosystem.
 * Defines levels of data granularity used across DNDHUBS platforms, including data storage and processing in Trakfox and HealthOrb DHIS2 integrations.
 * Supports extension via CustomDataGranularity for user-defined granularity levels.
 *
 * - 'keyvalue': Represents data at the key-value pair level, suitable for simple, unstructured storage.
 * @alias kv
 * Classifications: Aligns with NoSQL key-value database standards like Redis or DynamoDB.
 * Identifiers: lowercase: 'keyvalue', camelCase: 'keyvalueGranularity', snake_case: 'key_value_granularity', ALL_CAP: 'KEYVALUE', cache key: 'group:keyvalue:resourceId'.
 * Model Identifier Format: 'keyvalue-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'kv'; used in caching and configuration storage for DNDHUBS marketplace APIs.
 * @example
 * GET /api/config?granularity=keyvalue for retrieving key-value settings in Trakfox.
 *
 * - 'structured': Represents data organized in structured formats like tables or schemas.
 * Classifications: Aligns with relational database standards like SQL (e.g., PostgreSQL, MySQL).
 * Identifiers: lowercase: 'structured', camelCase: 'structuredGranularity', snake_case: 'structured_granularity', ALL_CAP: 'STRUCTURED', cache key: 'group:structured:resourceId'.
 * Model Identifier Format: 'structured-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'tabular'; applied in data warehousing for HealthOrb DHIS2 aggregates.
 * @example
 * POST /api/data/query?granularity=structured for querying structured datasets in DataOrb.
 *
 * - 'stream': Represents continuous data streams for real-time processing.
 * Classifications: Aligns with streaming platforms standards like Apache Kafka or AWS Kinesis.
 * Identifiers: lowercase: 'stream', camelCase: 'streamGranularity', snake_case: 'stream_granularity', ALL_CAP: 'STREAM', cache key: 'group:stream:resourceId'.
 * Model Identifier Format: 'stream-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'event-stream'; used in real-time analytics for Trakfox user events.
 * @example
 * SUBSCRIBE /api/streams/subscribe?granularity=stream for subscribing to live data feeds in Trakfox.
 *
 * - 'block': Represents data in fixed-size blocks, often for file or blockchain storage.
 * Classifications: Aligns with block storage standards like AWS EBS or blockchain protocols (e.g., Ethereum blocks).
 * Identifiers: lowercase: 'block', camelCase: 'blockGranularity', snake_case: 'block_granularity', ALL_CAP: 'BLOCK', cache key: 'group:block:resourceId'.
 * Model Identifier Format: 'block-{resourceType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'chunk'; enforced in distributed file systems for DNDHUBS digital asset storage.
 * @example
 * PUT /api/storage/upload?granularity=block for uploading block-based files in Trakfox.
 * 
 * - 'document' (Semi-Structured, Object/Document-Oriented Data)
 *  Classifications: Aligns with document DB standards like MongoDB/CouchDB.
 * Identifiers: lowercase: 'document', camelCase: 'documentGranularity', snake_case: 'document_granularity', ALL_CAP: 'DOCUMENT', cache key: 'group:document:resourceId'.
 * Model Identifier Format: 'document-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'object'; used in content management for Trakfox articles.
 * @example POST /api/content/upload?granularity=document for semi-structured posts.
 * 
 * 'graph' (Node/Edge-Based, Relational/Graph Data)
 * Classifications: Aligns with graph DB standards like Neo4j or RDF.
 * Identifiers: lowercase: 'graph', camelCase: 'graphGranularity', snake_case: 'graph_granularity', ALL_CAP: 'GRAPH', cache key: 'group:graph:resourceId'.
 * Model Identifier Format: 'graph-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'network'; used in social features for DNDHUBS communities.
 * @example GET /api/relationships/query?granularity=graph for traversing user delegations.
 * 
 * 'aggregated' (Summarized/Aggregated Data)
 * // Classifications: Aligns with data warehousing standards like OLAP cubes.
 * Identifiers: lowercase: 'aggregated', camelCase: 'aggregatedGranularity', snake_case: 'aggregated_granularity', ALL_CAP: 'AGGREGATED', cache key: 'group:aggregated:resourceId'.
 * Model Identifier Format: 'aggregated-{resourceType}-{timestamp}'.
 * Variations: Synonym: 'summary'; used in ERP-like reporting for DataOrb insights.
 * @example POST /api/reports/generate?granularity=aggregated for summarized trends.
 */
export type DataGranularityTaxonomy = CoreDataGranularity | CustomDataGranularity;
export type CoreDataGranularity = 'keyvalue' | 'structured' | 'stream' | 'block' | 'document' | 'graph' | 'aggregated';
export type CustomDataGranularity = string & { __datagranularity?: 'CustomDataGranularity' };