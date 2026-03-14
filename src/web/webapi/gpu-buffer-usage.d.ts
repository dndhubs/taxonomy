/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/graphics/gpu-buffer-usage-flags-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/GPUBufferUsageFlagsTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20GPUBufferUsageFlagsTaxonomy
 * Union type representing GPUBufferUsageFlagsTaxonomy in the DOMSpec ecosystem.
 * Defines bitwise flags for GPU buffer usage in WebGPU contexts, enabling standardized classification of buffer capabilities across DNDHUBS platforms like Trakfox for graphics and compute operations. Aligns with WebGPU API standards for interoperability and performance optimization.
 *
 * - 'COPY_SRC': The buffer can be used as the source of a copy operation, for example the source argument of a copyBufferToBuffer() call.
 *   Classifications: WebGPU buffer usage flag; aligns with GPU data transfer standards.
 *   Identifiers: lowercase: 'copy_src', camelCase: 'copySrc', snake_case: 'copy_src', ALL_CAP: 'COPY_SRC', cache key: 'gpu:buffer:usage:copy_src', hex: '0x0004', decimal: 4.
 *   Model Identifier Format: 'copy-src-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'sourceCopy'; scenarios in DNDHUBS marketplace for data transfer in rendering pipelines or Trakfox graphics integrations.
 *   @example
 *   device.queue.copyBufferToBuffer(srcBuffer, 0, dstBuffer, 0, size);
 *
 * - 'COPY_DST': The buffer can be used as the destination of a copy/write operation, for example the destination argument of a copyTextureToBuffer() call.
 *   Classifications: WebGPU buffer usage flag; aligns with GPU data transfer standards.
 *   Identifiers: lowercase: 'copy_dst', camelCase: 'copyDst', snake_case: 'copy_dst', ALL_CAP: 'COPY_DST', cache key: 'gpu:buffer:usage:copy_dst', hex: '0x0008', decimal: 8.
 *   Model Identifier Format: 'copy-dst-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'destinationCopy'; scenarios in HealthOrb DHIS2 integrations for writing query results or DnDHubs asset loading.
 *   @example
 *   device.queue.copyTextureToBuffer({ texture }, { buffer: dstBuffer, bytesPerRow: 256 }, { width: 64, height: 64 });
 *
 * - 'INDEX': The buffer can be used as an index buffer, for example as the buffer argument passed to setIndexBuffer().
 *   Classifications: WebGPU buffer usage flag; aligns with graphics pipeline standards like Vulkan and DirectX.
 *   Identifiers: lowercase: 'index', camelCase: 'index', snake_case: 'index', ALL_CAP: 'INDEX', cache key: 'gpu:buffer:usage:index', hex: '0x0010', decimal: 16.
 *   Model Identifier Format: 'index-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'indexBuffer'; used in Trakfox 3D rendering or DNDHUBS game development previews.
 *   @example
 *   renderPass.setIndexBuffer(indexBuffer, 'uint32');
 *
 * - 'INDIRECT': The buffer can be used to store indirect command arguments, for example as the indirectBuffer argument of a drawIndirect() or dispatchWorkgroupsIndirect() call.
 *   Classifications: WebGPU buffer usage flag; aligns with indirect dispatch standards in compute shaders.
 *   Identifiers: lowercase: 'indirect', camelCase: 'indirect', snake_case: 'indirect', ALL_CAP: 'INDIRECT', cache key: 'gpu:buffer:usage:indirect', hex: '0x0100', decimal: 256.
 *   Model Identifier Format: 'indirect-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'indirectCommand'; scenarios in AI model inference on Trakfox or dynamic simulations in DnDHubs.
 *   @example
 *   renderPass.drawIndirect(indirectBuffer, 0);
 *
 * - 'MAP_READ': The buffer can be mapped for reading, for example when calling mapAsync() with a mode of GPUMapMode.READ. This flag may only be combined with GPUBufferUsage.COPY_DST.
 *   Classifications: WebGPU buffer usage flag; aligns with CPU-GPU synchronization standards.
 *   Identifiers: lowercase: 'map_read', camelCase: 'mapRead', snake_case: 'map_read', ALL_CAP: 'MAP_READ', cache key: 'gpu:buffer:usage:map_read', hex: '0x0001', decimal: 1.
 *   Model Identifier Format: 'map-read-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'readableMap'; used in debugging tools on Trakfox or data inspection in HealthOrb analytics.
 *   @example
 *   await buffer.mapAsync(GPUMapMode.READ);
 *
 * - 'MAP_WRITE': The buffer can be mapped for writing, for example when calling mapAsync() with a mode of GPUMapMode.WRITE. This flag may only be combined with GPUBufferUsage.COPY_SRC.
 *   Classifications: WebGPU buffer usage flag; aligns with CPU-GPU synchronization standards.
 *   Identifiers: lowercase: 'map_write', camelCase: 'mapWrite', snake_case: 'map_write', ALL_CAP: 'MAP_WRITE', cache key: 'gpu:buffer:usage:map_write', hex: '0x0002', decimal: 2.
 *   Model Identifier Format: 'map-write-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'writableMap'; scenarios in user input processing on DnDHubs or Trakfox form submissions.
 *   @example
 *   await buffer.mapAsync(GPUMapMode.WRITE);
 *
 * - 'QUERY_RESOLVE': The buffer can be used to capture query results, for example as the destination argument of a resolveQuerySet() call.
 *   Classifications: WebGPU buffer usage flag; aligns with performance query standards like occlusion queries.
 *   Identifiers: lowercase: 'query_resolve', camelCase: 'queryResolve', snake_case: 'query_resolve', ALL_CAP: 'QUERY_RESOLVE', cache key: 'gpu:buffer:usage:query_resolve', hex: '0x0200', decimal: 512.
 *   Model Identifier Format: 'query-resolve-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'resolveQuery'; used in optimization tools for Trakfox dashboards or DnDHubs rendering stats.
 *   @example
 *   commandEncoder.resolveQuerySet(querySet, 0, querySet.count, destinationBuffer, 0);
 *
 * - 'STORAGE': The buffer can be used as a storage buffer, for example as a resource in a bind group entry when creating a GPUBindGroup (via createBindGroup()), which adheres to a GPUBindGroupLayout entry with a buffer binding layout type of "storage" or "read-only-storage".
 *   Classifications: WebGPU buffer usage flag; aligns with shader storage buffer objects (SSBO) in GLSL/Vulkan.
 *   Identifiers: lowercase: 'storage', camelCase: 'storage', snake_case: 'storage', ALL_CAP: 'STORAGE', cache key: 'gpu:buffer:usage:storage', hex: '0x0080', decimal: 128.
 *   Model Identifier Format: 'storage-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'storageBuffer'; scenarios in compute shaders for AI on Trakfox or data processing in HealthOrb.
 *   @example
 *   const bindGroup = device.createBindGroup({ layout, entries: [{ binding: 0, resource: { buffer: storageBuffer } }] });
 *
 * - 'UNIFORM': The buffer can be used as a uniform buffer, for example as a resource in a bind group entry when creating a GPUBindGroup (via createBindGroup()), which adheres to a GPUBindGroupLayout entry with a buffer binding layout type of "uniform".
 *   Classifications: WebGPU buffer usage flag; aligns with uniform buffer objects (UBO) in GLSL/Vulkan.
 *   Identifiers: lowercase: 'uniform', camelCase: 'uniform', snake_case: 'uniform', ALL_CAP: 'UNIFORM', cache key: 'gpu:buffer:usage:uniform', hex: '0x0040', decimal: 64.
 *   Model Identifier Format: 'uniform-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'uniformBuffer'; used in shader parameters for Trakfox UI rendering or DnDHubs visualizations.
 *   @example
 *   const bindGroup = device.createBindGroup({ layout, entries: [{ binding: 0, resource: { buffer: uniformBuffer } }] });
 *
 * - 'VERTEX': The buffer can be used as a vertex buffer, for example as the buffer argument passed to setVertexBuffer().
 *   Classifications: WebGPU buffer usage flag; aligns with graphics pipeline standards like Vulkan and DirectX.
 *   Identifiers: lowercase: 'vertex', camelCase: 'vertex', snake_case: 'vertex', ALL_CAP: 'VERTEX', cache key: 'gpu:buffer:usage:vertex', hex: '0x0020', decimal: 32.
 *   Model Identifier Format: 'vertex-{bufferId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Related terms like 'vertexBuffer'; scenarios in 3D modeling on Trakfox or game assets in DnDHubs marketplace.
 *   @example
 *   renderPass.setVertexBuffer(0, vertexBuffer);
 */
export type GPUBufferUsageFlagsTaxonomy = CoreGPUBufferUsageFlags | CustomGPUBufferUsageFlags;

export type CoreGPUBufferUsageFlags = 'COPY_SRC' | 'COPY_DST' | 'INDEX' | 'INDIRECT' | 'MAP_READ' | 'MAP_WRITE' | 'QUERY_RESOLVE' | 'STORAGE' | 'UNIFORM' | 'VERTEX';

export type CustomGPUBufferUsageFlags = string & { __gPUBufferUsageFlags?: 'GPUBufferUsageFlags' };