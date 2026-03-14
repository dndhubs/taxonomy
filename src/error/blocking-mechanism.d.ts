/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/blocking-mechanism-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/BlockingMechanismTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20BlockingMechanismTaxonomy
 * Union type representing BlockingMechanismTaxonomy in the DOMSpec ecosystem.
 * Defines mechanisms for blocking or mitigating security threats in web applications, APIs, and services within DNDHUBS platforms. Aligned with standards like OWASP, NIST Cybersecurity Framework, and ISO/IEC 27001, this taxonomy supports configuration of security controls in Trakfox API gateways, HealthOrb data protection modules, and DnDHubs marketplace integrations, enabling consistent threat prevention, access control, and compliance.
 *
 * - 'waf': Web Application Firewall mechanism that inspects and blocks malicious traffic based on rulesets targeting common attacks like SQL injection, XSS, or DDoS.
 *   Classifications: OWASP Web Application Firewall Project; NIST SP 800-53 (SI-4 System Monitoring); ISO/IEC 27001 (A.12.6.1 Technical Vulnerability Management).
 *   Identifiers: lowercase: 'waf', camelCase: 'wafMechanism', snake_case: 'waf_mechanism', ALL_CAP: 'WAF', cache key: 'mech:waf:blockId'.
 *   Model Identifier Format: 'waf-{mechType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'web firewall' or 'application shield'; used in Trakfox web app defenses against OWASP Top 10 threats or HealthOrb DHIS2 API protection from unauthorized data access.
 *   @example
 *   // Configuring WAF in API gateway
 *   const securityConfig = { mechanism: 'waf', rules: ['block-sql-injection', 'block-xss'] };
 *
 * - 'rate-limit': Rate limiting mechanism to throttle excessive requests, preventing abuse, DDoS, or brute-force attacks by enforcing request quotas.
 *   Classifications: OWASP Rate Limit Cheat Sheet; NIST SP 800-53 (AC-3 Access Enforcement); ISO/IEC 27001 (A.9.4.5 System Use Procedures).
 *   Identifiers: lowercase: 'rate-limit', camelCase: 'rateLimitMechanism', snake_case: 'rate_limit_mechanism', ALL_CAP: 'RATE_LIMIT', cache key: 'mech:rate-limit:blockId'.
 *   Model Identifier Format: 'rate-limit-{mechType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'throttling' or 'request limiting'; applied in DnDHubs marketplace to counter credential stuffing or in Trakfox beta for API endpoint protection during high-traffic events.
 *   @example
 *   // Applying rate limiting in middleware
 *   function rateLimitHandler(req) { if (req.count > 100) return { mechanism: 'rate-limit', action: 'block' }; }
 *
 * - 'auth': Authentication-based blocking, requiring valid credentials or tokens to grant access, blocking unauthorized attempts.
 *   Classifications: OWASP Authentication Cheat Sheet; NIST SP 800-53 (IA-2 Identification and Authentication); ISO/IEC 27001 (A.9.2.1 User Registration and De-registration).
 *   Identifiers: lowercase: 'auth', camelCase: 'authMechanism', snake_case: 'auth_mechanism', ALL_CAP: 'AUTH', cache key: 'mech:auth:blockId'.
 *   Model Identifier Format: 'auth-{mechType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'authorization check' or 'access control'; used in HealthOrb patient data APIs for JWT validation or Trakfox user login flows to prevent session hijacking.
 *   @example
 *   // Enforcing auth in route handler
 *   if (!user.token) throw new Error('Blocked by auth mechanism');
 *
 * - 'validation': Input validation mechanism to sanitize and block malformed or malicious inputs, mitigating injection attacks or data corruption.
 *   Classifications: OWASP Input Validation Cheat Sheet; NIST SP 800-53 (SI-10 Information Input Validation); ISO/IEC 27001 (A.14.2.4 Restrictions on Changes to Software Packages).
 *   Identifiers: lowercase: 'validation', camelCase: 'validationMechanism', snake_case: 'validation_mechanism', ALL_CAP: 'VALIDATION', cache key: 'mech:validation:blockId'.
 *   Model Identifier Format: 'validation-{mechType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'sanitization' or 'input checking'; integrated in DnDHubs form submissions to prevent XSS or in Trakfox analytics dashboards for query parameter validation.
 *   @example
 *   // Validating input in API
 *   if (!isValid(email)) return { mechanism: 'validation', error: 'Invalid input' };
 *
 * - 'none': No blocking mechanism applied, allowing unrestricted access for development, testing, or low-risk scenarios.
 *   Classifications: N/A (bypass or default); Aligns with NIST SP 800-53 (CA-9 Internal System Connections) for controlled environments.
 *   Identifiers: lowercase: 'none', camelCase: 'noneMechanism', snake_case: 'none_mechanism', ALL_CAP: 'NONE', cache key: 'mech:none:blockId'.
 *   Model Identifier Format: 'none-{mechType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'bypass' or 'unrestricted'; used in local dev environments for Trakfox prototyping or HealthOrb sandbox testing where security is handled externally.
 *   @example
 *   // Disabling blocking in dev mode
 *   const config = { mechanism: 'none' }; // For unrestricted access
 */
export type BlockingMechanismTaxonomy = 'waf' | 'rate-limit' | 'auth' | 'validation' | 'none';