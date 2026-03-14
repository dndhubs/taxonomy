/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/capec-attack-pattern-type-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/CAPECAttackPatternTypeTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20CAPECAttackPatternTypeTaxonomy
 * Union type representing CAPECAttackPatternTypeTaxonomy in the DOMSpec ecosystem.
 * Defines the abstraction levels and categories for Common Attack Pattern Enumeration and Classification (CAPEC) attack patterns, enabling standardized threat modeling, security analysis, and vulnerability classification within DNDHUBS platforms like Trakfox. This taxonomy aligns with MITRE CAPEC standards to facilitate consistent identification and mitigation of attack vectors in application security configurations.
 *
 * - 'category': Represents high-level groupings or collections of related attack patterns, often serving as organizational containers in the CAPEC hierarchy without detailing specific techniques.
 *   Classifications: MITRE CAPEC Category (e.g., views or collections); aligns with ISO/IEC 27005 for risk management categorization.
 *   Identifiers: lowercase: 'category', camelCase: 'categoryType', snake_case: 'category_type', ALL_CAP: 'CATEGORY', cache key: 'attack:category:patternId'.
 *   Model Identifier Format: 'category-{patternId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'group' or 'collection'; used in threat modeling overviews or aggregating patterns in security audits, e.g., in HealthOrb DHIS2 integrations for categorizing healthcare data breaches or DnDHubs marketplace for vendor risk assessments.
 *   @example
 *   // Classifying a CAPEC category in a security config
 *   const patternType: CAPECAttackPatternTypeTaxonomy = 'category';
 *   // e.g., CAPEC-435: Mobile Malware as a category in Trakfox security dashboards.
 *
 * - 'meta': Abstract characterizations of attack methodologies or techniques, providing a high-level overview without specific implementation details.
 *   Classifications: MITRE CAPEC Meta Attack Pattern; aligns with NIST SP 800-53 for abstract threat modeling.
 *   Identifiers: lowercase: 'meta', camelCase: 'metaType', snake_case: 'meta_type', ALL_CAP: 'META', cache key: 'attack:meta:patternId'.
 *   Model Identifier Format: 'meta-{patternId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'abstract' or 'high-level'; applied in early-stage vulnerability assessments or architectural reviews, e.g., in Trakfox beta for identifying broad attack surfaces in UI components or DnDHubs for API endpoint abstractions.
 *   @example
 *   // Using a meta pattern in threat analysis
 *   const patternType: CAPECAttackPatternTypeTaxonomy = 'meta';
 *   // e.g., CAPEC-112: Brute Force in DOMSpec configs for abstract authentication threats.
 *
 * - 'standard': Concrete descriptions of specific methodologies or techniques, more detailed than meta but not tied to particular technologies.
 *   Classifications: MITRE CAPEC Standard Attack Pattern; aligns with OWASP Top 10 for common web application attacks.
 *   Identifiers: lowercase: 'standard', camelCase: 'standardType', snake_case: 'standard_type', ALL_CAP: 'STANDARD', cache key: 'attack:standard:patternId'.
 *   Model Identifier Format: 'standard-{patternId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'concrete' or 'methodology-specific'; used in mid-level security controls or penetration testing, e.g., in HealthOrb for standard injection attacks on patient data or Trakfox loyalty programs for fraud detection.
 *   @example
 *   // Applying a standard pattern in vulnerability scanning
 *   const patternType: CAPECAttackPatternTypeTaxonomy = 'standard';
 *   // e.g., CAPEC-66: SQL Injection in DOMSpec resource props for database interactions.
 *
 * - 'detailed': Low-level, technology-specific attack patterns, often combining multiple standard patterns or focusing on precise exploitation techniques.
 *   Classifications: MITRE CAPEC Detailed Attack Pattern (formerly Compound); aligns with CWE for weakness enumeration in specific contexts.
 *   Identifiers: lowercase: 'detailed', camelCase: 'detailedType', snake_case: 'detailed_type', ALL_CAP: 'DETAILED', cache key: 'attack:detailed:patternId'.
 *   Model Identifier Format: 'detailed-{patternId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'compound' or 'specific'; employed in detailed code reviews or exploit simulations, e.g., in DnDHubs gaming integrations for detailed buffer overflows or Trakfox e-commerce for targeted XSS in cart resources.
 *   @example
 *   // Detailing an exploit in security reports
 *   const patternType: CAPECAttackPatternTypeTaxonomy = 'detailed';
 *   // e.g., CAPEC-253: Remote Code Inclusion in infrastructure configs for server-side vulnerabilities.
 */
export type CAPECAttackPatternTypeTaxonomy = 'category' | 'meta' | 'standard' | 'detailed';