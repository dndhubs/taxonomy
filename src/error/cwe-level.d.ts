/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/cwe-level-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/CWELevelTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20CWELevelTaxonomy
 * Union type representing CWELevelTaxonomy in the DOMSpec ecosystem.
 * Defines the abstraction levels and types for Common Weakness Enumeration (CWE) entries, facilitating standardized vulnerability classification, weakness enumeration, and security posture management within DNDHUBS platforms like Trakfox. This taxonomy aligns with MITRE CWE standards, incorporating abstraction levels (Pillar, Class, Base, Variant) and compound types (Chain, Composite) to support comprehensive threat modeling, code analysis, and compliance reporting in application configurations.
 *
 * - 'base': A weakness that is more specific than a Class but more general than a Variant, often describing a singular condition independent of specific resources or technologies, with defined detection methods.
 *   Classifications: MITRE CWE Base Abstraction Level; aligns with NIST SP 800-53 for control baselines and OWASP for common vulnerabilities.
 *   Identifiers: lowercase: 'base', camelCase: 'baseLevel', snake_case: 'base_level', ALL_CAP: 'BASE', cache key: 'cwe:base:entryId'.
 *   Model Identifier Format: 'base-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'standard weakness'; used in mid-level vulnerability scanning or code reviews, e.g., in HealthOrb DHIS2 for identifying base weaknesses in data handling or DnDHubs marketplace for API security audits.
 *   @example
 *   // Classifying a CWE base weakness in security analysis
 *   const weaknessLevel: CWELevelTaxonomy = 'base';
 *   // e.g., CWE-79: Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') as a base weakness in Trakfox UI components.
 *
 * - 'composite': A weakness comprising multiple distinct weaknesses that must all occur simultaneously to create an exploitable vulnerability.
 *   Classifications: MITRE CWE Composite Type; aligns with ISO/IEC 27005 for composite risk assessments.
 *   Identifiers: lowercase: 'composite', camelCase: 'compositeLevel', snake_case: 'composite_level', ALL_CAP: 'COMPOSITE', cache key: 'cwe:composite:entryId'.
 *   Model Identifier Format: 'composite-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'compound weakness'; applied in complex vulnerability chaining analysis, e.g., in Trakfox e-commerce for composite issues in payment processing or HealthOrb for multi-factor healthcare data breaches.
 *   @example
 *   // Identifying a composite CWE in threat modeling
 *   const weaknessLevel: CWELevelTaxonomy = 'composite';
 *   // e.g., CWE-384: Session Fixation as a composite involving multiple authentication flaws in DOMSpec identity resources.
 *
 * - 'variant': A weakness linked to a specific product, language, or technology, representing the most granular level of abstraction.
 *   Classifications: MITRE CWE Variant Abstraction Level; aligns with CWE views for language-specific weaknesses.
 *   Identifiers: lowercase: 'variant', camelCase: 'variantLevel', snake_case: 'variant_level', ALL_CAP: 'VARIANT', cache key: 'cwe:variant:entryId'.
 *   Model Identifier Format: 'variant-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'specific weakness'; used in targeted code audits or penetration testing, e.g., in DnDHubs gaming for variant buffer overflows in JavaScript or Trakfox beta for language-specific injections.
 *   @example
 *   // Applying a variant CWE in code review
 *   const weaknessLevel: CWELevelTaxonomy = 'variant';
 *   // e.g., CWE-80: Improper Neutralization of Script-Related HTML Tags in a Web Page (Basic XSS) as a variant in Trakfox form submissions.
 *
 * - 'class': An abstract weakness independent of specific languages or technologies, more specific than a Pillar but more general than a Base.
 *   Classifications: MITRE CWE Class Abstraction Level; aligns with architectural security principles in NIST frameworks.
 *   Identifiers: lowercase: 'class', camelCase: 'classLevel', snake_case: 'class_level', ALL_CAP: 'CLASS', cache key: 'cwe:class:entryId'.
 *   Model Identifier Format: 'class-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'category weakness'; employed in high-level design reviews, e.g., in HealthOrb for class-level access control issues or DnDHubs for workflow abstractions.
 *   @example
 *   // Using a class CWE in architectural assessment
 *   const weaknessLevel: CWELevelTaxonomy = 'class';
 *   // e.g., CWE-287: Improper Authentication as a class weakness in DOMSpec authentication configs.
 *
 * - 'chain': A sequential series of at least two weaknesses where the first enables the subsequent ones, leading to an exploitable security issue.
 *   Classifications: MITRE CWE Chain Type; aligns with attack chain modeling in MITRE ATT&CK.
 *   Identifiers: lowercase: 'chain', camelCase: 'chainLevel', snake_case: 'chain_level', ALL_CAP: 'CHAIN', cache key: 'cwe:chain:entryId'.
 *   Model Identifier Format: 'chain-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'weakness chain'; utilized in exploit path analysis, e.g., in Trakfox loyalty programs for chained fraud vulnerabilities or HealthOrb DHIS2 for sequential data exposure risks.
 *   @example
 *   // Modeling a chain CWE in vulnerability chaining
 *   const weaknessLevel: CWELevelTaxonomy = 'chain';
 *   // e.g., CWE-1232: Chain involving memory corruption leading to code execution in infrastructure resources.
 *
 * - 'pillar': The most abstract weakness theme, serving as a top-level category for related class, base, and variant weaknesses.
 *   Classifications: MITRE CWE Pillar Abstraction Level; aligns with broad themes in CWE Research Concepts View.
 *   Identifiers: lowercase: 'pillar', camelCase: 'pillarLevel', snake_case: 'pillar_level', ALL_CAP: 'PILLAR', cache key: 'cwe:pillar:entryId'.
 *   Model Identifier Format: 'pillar-{cweId}-{timestamp}' (kebab-case for consistent storage in databases like PostgreSQL).
 *   Variations and Use Cases: Synonyms like 'theme weakness'; applied in overarching security strategies, e.g., in DnDHubs for pillar-level resource management or Trakfox dashboards for thematic reporting.
 *   @example
 *   // Categorizing a pillar CWE in security overviews
 *   const weaknessLevel: CWELevelTaxonomy = 'pillar';
 *   // e.g., CWE-435: Improper Interaction Between Components as a pillar in DOMSpec integration configs.
 */
