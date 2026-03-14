/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/tech/storage-environment-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/StorageEnvironmentTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20StorageEnvironmentTaxonomy
 * Union type representing StorageEnvironmentTaxonomy in the DOMSpec ecosystem.
 * Defines environments for storage operations in technology infrastructure within DNDHUBS platforms. This taxonomy classifies runtime and hardware contexts for data persistence and access, aligning with standards like W3C Web Storage for browser, POSIX for Node/server, ISO/IEC 17788 for cloud/edge/virtual, JEDEC for CPU/system memory, and USB-IF for external. Usage notes: Used in configs to select appropriate storage drivers or APIs in Trakfox data syncing, HealthOrb offline modes, or DnDHubs IoT integrations, ensuring compatibility and performance across diverse deployments.
 *
 * - 'browser': Browser runtime storage using APIs like localStorage, IndexedDB, or Cache API.
 *   Classifications: W3C Web Storage and Indexed Database API; aligns with WHATWG standards for client-side persistence.
 *   Identifiers: lowercase: 'browser', camelCase: 'browserEnv', snake_case: 'browser_env', ALL_CAP: 'BROWSER', cache key: 'env:browser:storageId'.
 *   Model Identifier Format: 'browser-{storageType}-{timestamp}' (kebab-case for PostgreSQL compatibility).
 *   Variations and Use Cases: Synonyms like 'client-side'; scenarios include offline PWA storage in Trakfox apps or HealthOrb web interfaces.
 *   @example
 *   // In browser JS
 *   localStorage.setItem('key', 'value');
 *
 * - 'node': Node.js runtime for server-side file system and memory storage.
 *   Classifications: Node.js fs module; aligns with POSIX standards for file operations.
 *   Identifiers: lowercase: 'node', camelCase: 'nodeEnv', snake_case: 'node_env', ALL_CAP: 'NODE', cache key: 'env:node:storageId'.
 *   Model Identifier Format: 'node-{fsPath}-{timestamp}'.
 *   Variations and Use Cases: Includes Bun compatibility; for backend persistence in DnDHubs APIs.
 *   @example
 *   // In Node.js
 *   fs.writeFileSync('file.txt', 'data');
 *
 * - 'virtual': Virtual machines or containers for isolated storage environments.
 *   Classifications: Hypervisors like KVM/QEMU, Docker; aligns with ISO/IEC 17788 for virtualization.
 *   Identifiers: lowercase: 'virtual', camelCase: 'virtualEnv', snake_case: 'virtual_env', ALL_CAP: 'VIRTUAL', cache key: 'env:virtual:storageId'.
 *   Model Identifier Format: 'virtual-{vmId}-{timestamp}'.
 *   Variations and Use Cases: VMWare/ESXi; for scalable deployments in Trakfox cloud instances.
 *   @example
 *   // In Docker
 *   docker run -v /host/path:/container/path image;
 *
 * - 'edge': Edge computing runtimes for low-latency storage at network edges.
 *   Classifications: Cloudflare Workers KV, Deno Deploy; aligns with edge standards like W3C Server Timing.
 *   Identifiers: lowercase: 'edge', camelCase: 'edgeEnv', snake_case: 'edge_env', ALL_CAP: 'EDGE', cache key: 'env:edge:storageId'.
 *   Model Identifier Format: 'edge-{workerId}-{timestamp}'.
 *   Variations and Use Cases: Vercel Edge; for global caching in HealthOrb distributed apps.
 *   @example
 *   // In Cloudflare Worker
 *   await KV.put('key', 'value');
 *
 * - 'server': Traditional server environments for persistent storage.
 *   Classifications: Bare-metal or hosted servers; aligns with POSIX and ISO 80000 for data storage.
 *   Identifiers: lowercase: 'server', camelCase: 'serverEnv', snake_case: 'server_env', ALL_CAP: 'SERVER', cache key: 'env:server:storageId'.
 *   Model Identifier Format: 'server-{hostPath}-{timestamp}'.
 *   Variations and Use Cases: AWS EC2, GCP Compute; for core backend in DnDHubs platforms.
 *   @example
 *   // In server script
 *   mkdir -p /data/storage;
 *
 * - 'cdn': Content Delivery Network edge locations for cached storage.
 *   Classifications: CDNs like Akamai, Cloudfront; aligns with IETF HTTP caching (RFC 9111).
 *   Identifiers: lowercase: 'cdn', camelCase: 'cdnEnv', snake_case: 'cdn_env', ALL_CAP: 'CDN', cache key: 'env:cdn:storageId'.
 *   Model Identifier Format: 'cdn-{edgeLocation}-{timestamp}'.
 *   Variations and Use Cases: Fastly; for media delivery in Trakfox content.
 *   @example
 *   // In Cloudfront config
 *   // Set cache behaviors for objects.
 *
 * - 'cpu': CPU caches for ultra-fast, volatile storage (L1/L2/L3, SRAM).
 *   Classifications: Processor architecture; aligns with JEDEC JESD21-C for SRAM.
 *   Identifiers: lowercase: 'cpu', camelCase: 'cpuEnv', snake_case: 'cpu_env', ALL_CAP: 'CPU', cache key: 'env:cpu:storageId'.
 *   Model Identifier Format: 'cpu-{cacheLevel}-{timestamp}'.
 *   Variations and Use Cases: Intel/AMD caches; for low-latency ops in HealthOrb compute.
 *   @example
 *   // In assembly
 *   // Access via CPU instructions.
 *
 * - 'system': System memory for main RAM storage (DRAM).
 *   Classifications: JEDEC JESD79 for DDR SDRAM; aligns with ISO 80000.
 *   Identifiers: lowercase: 'system', camelCase: 'systemEnv', snake_case: 'system_env', ALL_CAP: 'SYSTEM', cache key: 'env:system:storageId'.
 *   Model Identifier Format: 'system-{ramModule}-{timestamp}'.
 *   Variations and Use Cases: DDR4/DDR5; for in-memory databases in DnDHubs.
 *   @example
 *   // In C
 *   malloc(1024 * 1024); // Allocate system RAM.
 *
 * - 'external': External devices for removable storage (USB, flash drives).
 *   Classifications: USB-IF standards; aligns with ISO/IEC 27040 for storage security.
 *   Identifiers: lowercase: 'external', camelCase: 'externalEnv', snake_case: 'external_env', ALL_CAP: 'EXTERNAL', cache key: 'env:external:storageId'.
 *   Model Identifier Format: 'external-{deviceId}-{timestamp}'.
 *   Variations and Use Cases: SD cards; for portable data in Trakfox field ops.
 *   @example
 *   // In OS
 *   mount /dev/sdb1 /mnt/external;
 *
 * - 'embedded': IoT/embedded systems for constrained storage (flash, EEPROM).
 *   Classifications: Embedded standards like ARM; aligns with IEC 62304 for medical devices in HealthOrb contexts.
 *   Identifiers: lowercase: 'embedded', camelCase: 'embeddedEnv', snake_case: 'embedded_env', ALL_CAP: 'EMBEDDED', cache key: 'env:embedded:storageId'.
 *   Model Identifier Format: 'embedded-{deviceType}-{timestamp}'.
 *   Variations and Use Cases: Raspberry Pi, Arduino; for sensor data in DnDHubs IoT.
 *   @example
 *   // In Arduino
 *   EEPROM.write(0, value);
 */
export type StorageEnvironmentTaxonomy = CoreStorageEnvironment | CustomStorageEnvironment;

export type CoreStorageEnvironment = 'browser' | 'node' | 'virtual' | 'edge' | 'server' | 'cdn' | 'cpu' | 'system' | 'external' | 'embedded';

export type CustomStorageEnvironment = string & { __storageenvironment?: 'StorageEnvironment' };