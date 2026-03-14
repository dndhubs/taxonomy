/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/security-domain-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/SecurityDomainTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20SecurityDomainTaxonomy
 * Union type representing SecurityDomainTaxonomy in the DOMSpec ecosystem.
 * Defines key security domains for vulnerability classification, risk assessment, and mitigation strategies in DNDHUBS platforms. Aligned with standards like OWASP Top 10 (2021), CWE Top 25, NIST SP 800-53, and ISO/IEC 27001 Annex A, this taxonomy enables consistent security modeling, auditing, and compliance in Trakfox web apps, HealthOrb data systems, and DnDHubs marketplace APIs, supporting threat prioritization and control implementation.
 *
 * - 'INJ': Domain covering injection attacks, where untrusted data is sent to an interpreter as part of a command or query.
 *   Classifications: OWASP A03:2021 - Injection; CWE-89 (SQL Injection), CWE-77 (Command Injection); NIST SP 800-53 (SI-10 Information Input Validation); ISO/IEC 27001 (A.8.25 Secure Development Lifecycle).
 *   Identifiers: lowercase: 'inj', camelCase: 'injDomain', snake_case: 'inj_domain', ALL_CAP: 'INJ', cache key: 'domain:inj:securityId'.
 *   Model Identifier Format: 'inj-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'sql-injection' or 'command-injection'; scenarios include SQL injection in HealthOrb DHIS2 database queries or command injection in Trakfox API parameter handling.
 *   @example
 *   // Validating against injection in API input
 *   sanitizeInput({ domain: 'INJ', query: userInput });
 *
 * - 'AUTH': Domain for authentication and authorization failures, including broken access controls.
 *   Classifications: OWASP A01:2021 - Broken Access Control, A07:2021 - Identification and Authentication Failures; CWE-287 (Improper Authentication); NIST SP 800-53 (IA-2 Identification and Authentication); ISO/IEC 27001 (A.5.15 Access Control).
 *   Identifiers: lowercase: 'auth', camelCase: 'authDomain', snake_case: 'auth_domain', ALL_CAP: 'AUTH', cache key: 'domain:auth:securityId'.
 *   Model Identifier Format: 'auth-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'access-control'; used in DnDHubs user role enforcement or Trakfox login bypass vulnerabilities.
 *   @example
 *   // Enforcing auth checks
 *   if (!isAuthenticated(user)) throw new Error('AUTH domain violation');
 *
 * - 'CRYP': Domain addressing cryptographic failures, such as weak encryption or improper key management.
 *   Classifications: OWASP A02:2021 - Cryptographic Failures; CWE-327 (Use of a Broken or Risky Cryptographic Algorithm); NIST SP 800-53 (SC-13 Cryptographic Protection); ISO/IEC 27001 (A.8.24 Use of Cryptography).
 *   Identifiers: lowercase: 'cryp', camelCase: 'crypDomain', snake_case: 'cryp_domain', ALL_CAP: 'CRYP', cache key: 'domain:cryp:securityId'.
 *   Model Identifier Format: 'cryp-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'crypto-fail'; applied in HealthOrb patient data encryption flaws or Trakfox TLS misconfigurations.
 *   @example
 *   // Checking crypto strength
 *   validateCrypto({ domain: 'CRYP', algo: 'AES-256' });
 *
 * - 'EXFL': Domain for data exfiltration, involving unauthorized data transfer out of a system.
 *   Classifications: MITRE ATT&CK (TA0010 Exfiltration); CWE-200 (Exposure of Sensitive Information); NIST SP 800-53 (AC-4 Information Flow Enforcement); ISO/IEC 27001 (A.8.16 Monitoring Activities).
 *   Identifiers: lowercase: 'exfl', camelCase: 'exflDomain', snake_case: 'exfl_domain', ALL_CAP: 'EXFL', cache key: 'domain:exfl:securityId'.
 *   Model Identifier Format: 'exfl-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'data-theft'; common in DnDHubs API data leaks or Trakfox cloud storage breaches.
 *   @example
 *   // Monitoring for exfiltration
 *   detectExfil({ domain: 'EXFL', traffic: outboundData });
 *
 * - 'CONF': Domain covering security misconfigurations, like default credentials or unnecessary features.
 *   Classifications: OWASP A05:2021 - Security Misconfiguration; CWE-16 (Configuration); NIST SP 800-53 (CM-6 Configuration Settings); ISO/IEC 27001 (A.8.9 System Configuration Management).
 *   Identifiers: lowercase: 'conf', camelCase: 'confDomain', snake_case: 'conf_domain', ALL_CAP: 'CONF', cache key: 'domain:conf:securityId'.
 *   Model Identifier Format: 'conf-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'misconfig'; used in HealthOrb server setups or Trakfox deployment errors.
 *   @example
 *   // Scanning for misconfigs
 *   auditConfig({ domain: 'CONF', settings: appConfig });
 *
 * - 'VULN': Domain for vulnerable and outdated components, including third-party libraries.
 *   Classifications: OWASP A06:2021 - Vulnerable and Outdated Components; CWE-937 (Using Components with Known Vulnerabilities); NIST SP 800-53 (SA-22 Unsupported System Components); ISO/IEC 27001 (A.8.26 Application Security Requirements).
 *   Identifiers: lowercase: 'vuln', camelCase: 'vulnDomain', snake_case: 'vuln_domain', ALL_CAP: 'VULN', cache key: 'domain:vuln:securityId'.
 *   Model Identifier Format: 'vuln-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'outdated-deps'; integrated in DnDHubs dependency scans or Trakfox package updates.
 *   @example
 *   // Checking vulnerabilities
 *   scanDeps({ domain: 'VULN', packages: ['log4j'] });
 *
 * - 'INTG': Domain addressing software and data integrity failures.
 *   Classifications: OWASP A08:2021 - Software and Data Integrity Failures; CWE-345 (Insufficient Verification of Data Authenticity); NIST SP 800-53 (SI-7 Software, Firmware, and Information Integrity); ISO/IEC 27001 (A.8.25 Secure Development Lifecycle).
 *   Identifiers: lowercase: 'intg', camelCase: 'intgDomain', snake_case: 'intg_domain', ALL_CAP: 'INTG', cache key: 'domain:intg:securityId'.
 *   Model Identifier Format: 'intg-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'integrity-fail'; applied in HealthOrb data tampering detection or Trakfox update verifications.
 *   @example
 *   // Verifying integrity
 *   checkHash({ domain: 'INTG', file: 'update.exe' });
 *
 * - 'LOGS': Domain for security logging and monitoring failures.
 *   Classifications: OWASP A09:2021 - Security Logging and Monitoring Failures; CWE-778 (Insufficient Logging); NIST SP 800-53 (AU-2 Audit Events); ISO/IEC 27001 (A.8.15 Logging).
 *   Identifiers: lowercase: 'logs', camelCase: 'logsDomain', snake_case: 'logs_domain', ALL_CAP: 'LOGS', cache key: 'domain:logs:securityId'.
 *   Model Identifier Format: 'logs-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'monitoring-fail'; used in DnDHubs audit trails or Trakfox incident logging gaps.
 *   @example
 *   // Configuring logging
 *   setupLogs({ domain: 'LOGS', level: 'debug' });
 *
 * - 'SSRF': Domain for server-side request forgery, tricking servers into making unintended requests.
 *   Classifications: OWASP A10:2021 - Server-Side Request Forgery (SSRF); CWE-918 (SSRF); NIST SP 800-53 (SC-7 Boundary Protection); ISO/IEC 27001 (A.8.16 Monitoring Activities).
 *   Identifiers: lowercase: 'ssrf', camelCase: 'ssrfDomain', snake_case: 'ssrf_domain', ALL_CAP: 'SSRF', cache key: 'domain:ssrf:securityId'.
 *   Model Identifier Format: 'ssrf-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'server-forge'; common in HealthOrb API proxy abuses or Trakfox internal network exposures.
 *   @example
 *   // Blocking SSRF
 *   validateURL({ domain: 'SSRF', input: userURL });
 *
 * - 'DOS': Domain for denial of service attacks, overwhelming systems to disrupt availability.
 *   Classifications: CWE-400 (Uncontrolled Resource Consumption); NIST SP 800-53 (SC-5 Denial of Service Protection); ISO/IEC 27001 (A.8.21 Security of Network Services).
 *   Identifiers: lowercase: 'dos', camelCase: 'dosDomain', snake_case: 'dos_domain', ALL_CAP: 'DOS', cache key: 'domain:dos:securityId'.
 *   Model Identifier Format: 'dos-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'ddos'; applied in DnDHubs service floods or Trakfox rate-limiting defenses.
 *   @example
 *   // Mitigating DoS
 *   rateLimit({ domain: 'DOS', requests: 1000 });
 *
 * - 'PRIV': Domain for privilege escalation, allowing unauthorized elevation of access levels.
 *   Classifications: CWE-269 (Improper Privilege Management); NIST SP 800-53 (AC-6 Least Privilege); ISO/IEC 27001 (A.5.15 Access Control).
 *   Identifiers: lowercase: 'priv', camelCase: 'privDomain', snake_case: 'priv_domain', ALL_CAP: 'PRIV', cache key: 'domain:priv:securityId'.
 *   Model Identifier Format: 'priv-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'escalation'; used in HealthOrb admin exploits or Trakfox vertical escalation bugs.
 *   @example
 *   // Checking privileges
 *   enforcePriv({ domain: 'PRIV', user: 'guest' });
 *
 * - 'SESS': Domain for session management issues, such as fixation or hijacking.
 *   Classifications: CWE-384 (Session Fixation); NIST SP 800-53 (IA-2 Identification and Authentication); ISO/IEC 27001 (A.8.2 Privileged Access Rights).
 *   Identifiers: lowercase: 'sess', camelCase: 'sessDomain', snake_case: 'sess_domain', ALL_CAP: 'SESS', cache key: 'domain:sess:securityId'.
 *   Model Identifier Format: 'sess-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'session-hijack'; integrated in DnDHubs cookie security or Trakfox token management.
 *   @example
 *   // Securing sessions
 *   regenerateSession({ domain: 'SESS', id: sessionId });
 *
 * - 'VALN': Domain for validation failures, leading to improper input handling.
 *   Classifications: CWE-20 (Improper Input Validation); NIST SP 800-53 (SI-10 Information Input Validation); ISO/IEC 27001 (A.8.24 Use of Cryptography).
 *   Identifiers: lowercase: 'valn', camelCase: 'valnDomain', snake_case: 'valn_domain', ALL_CAP: 'VALN', cache key: 'domain:valn:securityId'.
 *   Model Identifier Format: 'valn-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'input-fail'; applied in HealthOrb form validations or Trakfox query sanitization.
 *   @example
 *   // Performing validation
 *   validateData({ domain: 'VALN', input: formData });
 *
 * - 'BUFF': Domain for buffer and memory issues, like overflows or use-after-free.
 *   Classifications: CWE-119 (Improper Restriction of Operations within the Bounds of a Memory Buffer), CWE-416 (Use After Free); NIST SP 800-53 (SI-16 Memory Protection); ISO/IEC 27001 (A.8.25 Secure Development Lifecycle).
 *   Identifiers: lowercase: 'buff', camelCase: 'buffDomain', snake_case: 'buff_domain', ALL_CAP: 'BUFF', cache key: 'domain:buff:securityId'.
 *   Model Identifier Format: 'buff-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'overflow'; common in DnDHubs native code or Trakfox memory leaks.
 *   @example
 *   // Bounding buffers
 *   safeCopy({ domain: 'BUFF', src: data, size: 1024 });
 *
 * - 'RACE': Domain for race conditions, exploiting timing discrepancies in concurrent operations.
 *   Classifications: CWE-362 (Concurrent Execution using Shared Resource with Improper Synchronization); NIST SP 800-53 (SC-3 Security Function Isolation); ISO/IEC 27001 (A.8.29 Security Testing in Development and Acceptance).
 *   Identifiers: lowercase: 'race', camelCase: 'raceDomain', snake_case: 'race_domain', ALL_CAP: 'RACE', cache key: 'domain:race:securityId'.
 *   Model Identifier Format: 'race-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'timing-attack'; used in HealthOrb multi-threaded processes or Trakfox concurrent accesses.
 *   @example
 *   // Synchronizing access
 *   lockResource({ domain: 'RACE', op: 'write' });
 *
 * - 'PATH': Domain for path traversal, allowing access to arbitrary files via input manipulation.
 *   Classifications: CWE-22 (Improper Limitation of a Pathname to a Restricted Directory); NIST SP 800-53 (AC-3 Access Enforcement); ISO/IEC 27001 (A.8.4 Access Restrictions Supporting Utility Programs).
 *   Identifiers: lowercase: 'path', camelCase: 'pathDomain', snake_case: 'path_domain', ALL_CAP: 'PATH', cache key: 'domain:path:securityId'.
 *   Model Identifier Format: 'path-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'directory-traversal'; applied in DnDHubs file uploads or Trakfox static file serving.
 *   @example
 *   // Canonicalizing paths
 *   resolvePath({ domain: 'PATH', input: '../etc/passwd' });
 *
 * - 'XXSS': Domain for cross-site scripting (XSS), injecting malicious scripts into web pages.
 *   Classifications: CWE-79 (Improper Neutralization of Input During Web Page Generation); OWASP A03:2021 (Injection subset); NIST SP 800-53 (SI-10 Information Input Validation); ISO/IEC 27001 (A.8.16 Monitoring Activities).
 *   Identifiers: lowercase: 'xxss', camelCase: 'xxssDomain', snake_case: 'xxss_domain', ALL_CAP: 'XXSS', cache key: 'domain:xxss:securityId'.
 *   Model Identifier Format: 'xxss-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'xss'; common in HealthOrb user inputs or Trakfox dynamic content rendering.
 *   @example
 *   // Escaping output
 *   escapeHTML({ domain: 'XXSS', content: userComment });
 *
 * - 'CSRF': Domain for cross-site request forgery, tricking users into unintended actions.
 *   Classifications: CWE-352 (Cross-Site Request Forgery); NIST SP 800-53 (SC-18 Mobile Code); ISO/IEC 27001 (A.8.28 Secure System Architecture and Engineering Principles).
 *   Identifiers: lowercase: 'csrf', camelCase: 'csrfDomain', snake_case: 'csrf_domain', ALL_CAP: 'CSRF', cache key: 'domain:csrf:securityId'.
 *   Model Identifier Format: 'csrf-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'request-forge'; used in DnDHubs form submissions or Trakfox state-changing requests.
 *   @example
 *   // Validating CSRF tokens
 *   checkToken({ domain: 'CSRF', token: reqToken });
 *
 * - 'LEAK': Domain for information disclosure, exposing sensitive data unintentionally.
 *   Classifications: CWE-200 (Exposure of Sensitive Information to an Unauthorized Actor); NIST SP 800-53 (AC-21 Information Sharing); ISO/IEC 27001 (A.5.33 Protection of Records).
 *   Identifiers: lowercase: 'leak', camelCase: 'leakDomain', snake_case: 'leak_domain', ALL_CAP: 'LEAK', cache key: 'domain:leak:securityId'.
 *   Model Identifier Format: 'leak-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'data-leak'; applied in HealthOrb error messages or Trakfox debug outputs.
 *   @example
 *   // Masking sensitive data
 *   redactInfo({ domain: 'LEAK', data: logEntry });
 *
 * - 'SUPPLY': Domain for supply chain attacks, compromising dependencies or build processes.
 *   Classifications: OWASP A08:2021 (Integrity subset); CWE-1357 (Reliance on Untrusted Inputs in a Security Decision); NIST SP 800-53 (SA-12 Supply Chain Protection); ISO/IEC 27001 (A.5.23 Information Security for Use of Cloud Services).
 *   Identifiers: lowercase: 'supply', camelCase: 'supplyDomain', snake_case: 'supply_domain', ALL_CAP: 'SUPPLY', cache key: 'domain:supply:securityId'.
 *   Model Identifier Format: 'supply-{domainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'chain-attack'; common in DnDHubs vendor integrations or Trakfox library compromises.
 *   @example
 *   // Verifying supply chain
 *   auditChain({ domain: 'SUPPLY', deps: thirdParty });
 */
export type SecurityDomainTaxonomy = CoreSecurityDomain | CustomSecurityDomain;

export type CoreSecurityDomain = 'INJ' | 'AUTH' | 'CRYP' | 'EXFL' | 'CONF' | 'VULN' | 'INTG' | 'LOGS' | 'SSRF' | 'DOS' | 'PRIV' | 'SESS' | 'VALN' | 'BUFF' | 'RACE' | 'PATH' | 'XXSS' | 'CSRF' | 'LEAK' | 'SUPPLY';

export type CustomSecurityDomain = string & { __securitydomain?: 'SecurityDomain' };