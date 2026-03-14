/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/tech/volatility-classification-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/VolatilityClassificationTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20VolatilityClassificationTaxonomy
 * Union type representing VolatilityClassificationTaxonomy in the DOMSpec ecosystem.
 * Defines classifications for data volatility in storage and memory systems within DNDHUBS platforms. This taxonomy categorizes whether data persists after power loss, supporting decisions in caching, persistence, and reliability configs. Aligns with standards like JEDEC JESD79 for DRAM (volatile), JEDEC JESD218 for SSD endurance (non-volatile), and SNIA for hybrid persistent memory. Usage notes: Applied in resource specs for selecting storage drivers in Trakfox high-availability setups, HealthOrb data integrity, or DnDHubs embedded devices, ensuring appropriate handling of transient vs. durable data.
 *
 * - 'Volatile': Data is lost on power-off, typically for fast, temporary storage like RAM.
 *   Classifications: Aligns with JEDEC JESD79 for DDR SDRAM; common in CPU caches and main memory.
 *   Identifiers: lowercase: 'volatile', camelCase: 'volatileClass', snake_case: 'volatile_class', ALL_CAP: 'VOLATILE', cache key: 'class:volatile:storageId'.
 *   Model Identifier Format: 'volatile-{memoryType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 *   Variations and Use Cases: Synonyms like 'transient'; scenarios include in-memory caching in Trakfox real-time analytics or HealthOrb session data.
 *   @example
 *   // In code config
 *   cache.setVolatility('Volatile'); // For RAM-based temp storage
 *
 * - 'NonVolatile': Data persists across power cycles, for durable storage like disks or flash.
 *   Classifications: Aligns with JEDEC JESD218 for non-volatile memory endurance; ISO/IEC 27040 for secure storage.
 *   Identifiers: lowercase: 'nonvolatile', camelCase: 'nonVolatileClass', snake_case: 'non_volatile_class', ALL_CAP: 'NONVOLATILE', cache key: 'class:nonvolatile:storageId'.
 *   Model Identifier Format: 'nonvolatile-{deviceType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'persistent'; used for databases in DnDHubs governance modules or archival in Trakfox backups.
 *   @example
 *   // In storage setup
 *   storage.init({ volatility: 'NonVolatile' }); // For disk persistence
 *
 * - 'Hybrid': Mix of volatile and non-volatile characteristics, like NVRAM or virtual memory with swapping.
 *   Classifications: Aligns with SNIA NVM Programming Model for persistent memory; hybrid standards in Intel Optane.
 *   Identifiers: lowercase: 'hybrid', camelCase: 'hybridClass', snake_case: 'hybrid_class', ALL_CAP: 'HYBRID', cache key: 'class:hybrid:storageId'.
 *   Model Identifier Format: 'hybrid-{configType}-{timestamp}'.
 *   Variations and Use Cases: Includes 'persistent-ram'; for fault-tolerant systems in HealthOrb patient records or Trakfox hybrid caches.
 *   @example
 *   // In advanced config
 *   memory.allocate({ volatility: 'Hybrid' }); // For NVRAM-like behavior
 */
export type VolatilityClassificationTaxonomy = CoreVolatilityClassification | CustomVolatilityClassification;

export type CoreVolatilityClassification = 'Volatile' | 'NonVolatile' | 'Hybrid';

export type CustomVolatilityClassification = string & { __volatilityclassification?: 'VolatilityClassification' };