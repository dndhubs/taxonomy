/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/threat-classification-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ThreatClassificationTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ThreatClassificationTaxonomy
 * Union type representing ThreatClassificationTaxonomy in the DOMSpec ecosystem.
 * Defines common threat classifications for security analysis and vulnerability assessment in DNDHUBS platforms like Trakfox, aligning with WASC, OWASP, CAPEC, and CWE standards to enable consistent identification, mitigation, and compliance reporting in application configurations.
 *
 * - 'HTTP Request Smuggling': An attack that exploits differences in how front-end and back-end servers process HTTP requests, allowing attackers to bypass security controls or interfere with requests.
 *   Classifications: WASC-26; CAPEC-33; CWE-444; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'http request smuggling', camelCase: 'httpRequestSmuggling', snake_case: 'http_request_smuggling', ALL_CAP: 'HTTP_REQUEST_SMUGGLING', cache key: 'attack:http request smuggling:patternId'.
 *   Model Identifier Format: 'http-request-smuggling-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'request smuggling'; used in API gateway attacks or cache poisoning in Trakfox e-commerce platforms or HealthOrb DHIS2 integrations.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'HTTP Request Smuggling';
 *   // e.g., exploiting request parsing differences in DOMSpec proxy configs.
 *
 * - 'HTTP Response Splitting': An attack injecting newline characters into HTTP headers to create additional responses, leading to cache poisoning or XSS.
 *   Classifications: WASC-25; CAPEC-34; CWE-113; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'http response splitting', camelCase: 'httpResponseSplitting', snake_case: 'http_response_splitting', ALL_CAP: 'HTTP_RESPONSE_SPLITTING', cache key: 'attack:http response splitting:patternId'.
 *   Model Identifier Format: 'http-response-splitting-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'response splitting'; applied in header manipulation for phishing in DnDHubs marketplace APIs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'HTTP Response Splitting';
 *   // e.g., injecting CRLF in Trakfox response headers.
 *
 * - 'Embedding NULL Bytes': An attack embedding null bytes in input to bypass filters or truncate strings, often in file uploads or API parameters.
 *   Classifications: WASC-28 (Null Byte Injection); CAPEC-52; CWE-158; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'embedding null bytes', camelCase: 'embeddingNullBytes', snake_case: 'embedding_null_bytes', ALL_CAP: 'EMBEDDING_NULL_BYTES', cache key: 'attack:embedding null bytes:patternId'.
 *   Model Identifier Format: 'embedding-null-bytes-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'null byte injection'; used in file path manipulation in HealthOrb patient data uploads.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Embedding NULL Bytes';
 *   // e.g., truncating filenames in DOMSpec storage configs.
 *
 * - 'Session Credential Falsification through Prediction': An attack predicting session IDs or credentials to hijack sessions.
 *   Classifications: WASC-18 (Credential/Session Prediction); CAPEC-59; CWE-6, CWE-330, CWE-331; aligns with OWASP A07:2021-Identification and Authentication Failures.
 *   Identifiers: lowercase: 'session credential falsification through prediction', camelCase: 'sessionCredentialFalsificationThroughPrediction', snake_case: 'session_credential_falsification_through_prediction', ALL_CAP: 'SESSION_CREDENTIAL_FALSIFICATION_THROUGH_PREDICTION', cache key: 'attack:session credential falsification through prediction:patternId'.
 *   Model Identifier Format: 'session-credential-falsification-through-prediction-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'session prediction'; exploited in weak randomness for tokens in Trakfox loyalty programs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Session Credential Falsification through Prediction';
 *   // e.g., guessing session IDs in DnDHubs gaming sessions.
 *
 * - 'Session Fixation': An attack forcing a user's session ID to a known value to hijack the session later.
 *   Classifications: WASC-37; CAPEC-61; CWE-384; aligns with OWASP A07:2021-Identification and Authentication Failures.
 *   Identifiers: lowercase: 'session fixation', camelCase: 'sessionFixation', snake_case: 'session_fixation', ALL_CAP: 'SESSION_FIXATION', cache key: 'attack:session fixation:patternId'.
 *   Model Identifier Format: 'session-fixation-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'session riding'; used in authentication bypass in HealthOrb DHIS2 logins.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Session Fixation';
 *   // e.g., pre-setting session IDs in Trakfox user auth.
 *
 * - 'Cross Site Request Forgery': An attack tricking authenticated users into submitting unauthorized requests.
 *   Classifications: WASC-9; CAPEC-62; CWE-352; aligns with OWASP A08:2021-Software and Data Integrity Failures.
 *   Identifiers: lowercase: 'cross site request forgery', camelCase: 'crossSiteRequestForgery', snake_case: 'cross_site_request_forgery', ALL_CAP: 'CROSS_SITE_REQUEST_FORGERY', cache key: 'attack:cross site request forgery:patternId'.
 *   Model Identifier Format: 'cross-site-request-forgery-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'CSRF'; common in form submissions in DnDHubs marketplace transactions.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Cross Site Request Forgery';
 *   // e.g., forged requests in DOMSpec API endpoints.
 *
 * - 'Cross-Site Scripting (XSS)': An attack injecting malicious scripts into trusted websites to execute in users' browsers.
 *   Classifications: WASC-8; CAPEC-63; CWE-79; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'cross-site scripting (xss)', camelCase: 'crossSiteScriptingXss', snake_case: 'cross_site_scripting_xss', ALL_CAP: 'CROSS_SITE_SCRIPTING_XSS', cache key: 'attack:cross-site scripting (xss):patternId'.
 *   Model Identifier Format: 'cross-site-scripting-(xss)-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'XSS'; prevalent in UI inputs in Trakfox beta forms.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Cross-Site Scripting (XSS)';
 *   // e.g., script injection in HealthOrb patient portals.
 *
 * - 'SQL Injection': An attack injecting malicious SQL code into queries to manipulate databases.
 *   Classifications: WASC-19; CAPEC-66; CWE-89; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'sql injection', camelCase: 'sqlInjection', snake_case: 'sql_injection', ALL_CAP: 'SQL_INJECTION', cache key: 'attack:sql injection:patternId'.
 *   Model Identifier Format: 'sql-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'SQLi'; used in database queries in DnDHubs user data.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'SQL Injection';
 *   // e.g., query manipulation in Trakfox cart resources.
 *
 * - 'String Format Overflow in syslog()': An attack exploiting format string vulnerabilities in syslog to cause buffer overflows.
 *   Classifications: WASC-6 (Format String); CAPEC-67; CWE-134; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'string format overflow in syslog()', camelCase: 'stringFormatOverflowInSyslog', snake_case: 'string_format_overflow_in_syslog', ALL_CAP: 'STRING_FORMAT_OVERFLOW_IN_SYSLOG', cache key: 'attack:string format overflow in syslog():patternId'.
 *   Model Identifier Format: 'string-format-overflow-in-syslog-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'format string attack'; targeted at logging in HealthOrb integrations.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'String Format Overflow in syslog()';
 *   // e.g., format string exploits in DOMSpec logging.
 *
 * - 'XPath Injection': An attack injecting malicious input into XPath queries to manipulate XML data.
 *   Classifications: WASC-39; CAPEC-83; CWE-643; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'xpath injection', camelCase: 'xpathInjection', snake_case: 'xpath_injection', ALL_CAP: 'XPATH_INJECTION', cache key: 'attack:xpath injection:patternId'.
 *   Model Identifier Format: 'xpath-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'XPathi'; used in XML parsing in Trakfox configurations.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'XPath Injection';
 *   // e.g., query injection in DnDHubs XML APIs.
 *
 * - 'XQuery Injection': An attack injecting malicious input into XQuery expressions to manipulate XML databases.
 *   Classifications: WASC-652; CAPEC-84; CWE-652; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'xquery injection', camelCase: 'xqueryInjection', snake_case: 'xquery_injection', ALL_CAP: 'XQUERY_INJECTION', cache key: 'attack:xquery injection:patternId'.
 *   Model Identifier Format: 'xquery-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'XQueryi'; similar to XPath in advanced XML queries in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'XQuery Injection';
 *   // e.g., exploiting XQuery in DOMSpec data queries.
 *
 * - 'Forceful Browsing': An attack accessing unauthorized URLs or resources by guessing or forcing navigation.
 *   Classifications: WASC-34 (Predictable Resource Location); CAPEC-87; CWE-425; aligns with OWASP A01:2021-Broken Access Control.
 *   Identifiers: lowercase: 'forceful browsing', camelCase: 'forcefulBrowsing', snake_case: 'forceful_browsing', ALL_CAP: 'FORCEFUL_BROWSING', cache key: 'attack:forceful browsing:patternId'.
 *   Model Identifier Format: 'forceful-browsing-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'predictable resource location'; used in directory guessing in Trakfox admin panels.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Forceful Browsing';
 *   // e.g., accessing hidden resources in DnDHubs.
 *
 * - 'OS Command Injection': An attack injecting OS commands through application input to execute arbitrary code.
 *   Classifications: WASC-31; CAPEC-88; CWE-78; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'os command injection', camelCase: 'osCommandInjection', snake_case: 'os_command_injection', ALL_CAP: 'OS_COMMAND_INJECTION', cache key: 'attack:os command injection:patternId'.
 *   Model Identifier Format: 'os-command-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'shell injection'; exploited in system calls in HealthOrb scripts.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'OS Command Injection';
 *   // e.g., command execution in Trakfox infrastructure.
 *
 * - 'Forced Integer Overflow': An attack forcing integer overflows to cause unexpected behavior or crashes.
 *   Classifications: WASC-3 (Integer Overflows); CAPEC-92; CWE-190; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'forced integer overflow', camelCase: 'forcedIntegerOverflow', snake_case: 'forced_integer_overflow', ALL_CAP: 'FORCED_INTEGER_OVERFLOW', cache key: 'attack:forced integer overflow:patternId'.
 *   Model Identifier Format: 'forced-integer-overflow-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'integer overflow'; used in numeric inputs in DnDHubs gaming calculations.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Forced Integer Overflow';
 *   // e.g., overflowing integers in DOMSpec financial computations.
 *
 * - 'Overflow Buffers': An attack overflowing buffers to corrupt memory or execute code.
 *   Classifications: WASC-7 (Buffer Overflow); CAPEC-100; CWE-120; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'overflow buffers', camelCase: 'overflowBuffers', snake_case: 'overflow_buffers', ALL_CAP: 'OVERFLOW_BUFFERS', cache key: 'attack:overflow buffers:patternId'.
 *   Model Identifier Format: 'overflow-buffers-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'buffer overflow'; common in C/C++ components in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Overflow Buffers';
 *   // e.g., buffer overflows in HealthOrb native modules.
 *
 * - 'Server Side Include (SSI) Injection': An attack injecting SSI directives to execute code or include files.
 *   Classifications: WASC-36; CAPEC-101; CWE-97; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'server side include (ssi) injection', camelCase: 'serverSideIncludeSsiInjection', snake_case: 'server_side_include_ssi_injection', ALL_CAP: 'SERVER_SIDE_INCLUDE_SSI_INJECTION', cache key: 'attack:server side include (ssi) injection:patternId'.
 *   Model Identifier Format: 'server-side-include-(ssi)-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'SSI injection'; used in web server configs in DnDHubs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Server Side Include (SSI) Injection';
 *   // e.g., SSI in Trakfox legacy pages.
 *
 * - 'HTTP Request Splitting': An attack splitting HTTP requests to smuggle additional requests.
 *   Classifications: WASC-24; CAPEC-34; CWE-113; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'http request splitting', camelCase: 'httpRequestSplitting', snake_case: 'http_request_splitting', ALL_CAP: 'HTTP_REQUEST_SPLITTING', cache key: 'attack:http request splitting:patternId'.
 *   Model Identifier Format: 'http-request-splitting-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'request splitting'; similar to smuggling in HealthOrb proxies.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'HTTP Request Splitting';
 *   // e.g., splitting requests in DOMSpec gateways.
 *
 * - 'Brute Force': An attack using trial-and-error to guess credentials or keys.
 *   Classifications: WASC-11; CAPEC-112; CWE-307; aligns with OWASP A02:2021-Cryptographic Failures.
 *   Identifiers: lowercase: 'brute force', camelCase: 'bruteForce', snake_case: 'brute_force', ALL_CAP: 'BRUTE_FORCE', cache key: 'attack:brute force:patternId'.
 *   Model Identifier Format: 'brute-force-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'credential stuffing'; targeted at logins in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Brute Force';
 *   // e.g., password guessing in DnDHubs auth.
 *
 * - 'Flooding': An attack overwhelming resources with requests to cause denial of service.
 *   Classifications: WASC-10 (Denial of Service); CAPEC-125; CWE-400; aligns with OWASP A09:2021-Security Logging and Monitoring Failures.
 *   Identifiers: lowercase: 'flooding', camelCase: 'flooding', snake_case: 'flooding', ALL_CAP: 'FLOODING', cache key: 'attack:flooding:patternId'.
 *   Model Identifier Format: 'flooding-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'DoS flooding'; used in DDoS against HealthOrb servers.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Flooding';
 *   // e.g., request flooding in Trakfox APIs.
 *
 * - 'Path Traversal': An attack traversing file paths to access unauthorized files.
 *   Classifications: WASC-33; CAPEC-126; CWE-22; aligns with OWASP A01:2021-Broken Access Control.
 *   Identifiers: lowercase: 'path traversal', camelCase: 'pathTraversal', snake_case: 'path_traversal', ALL_CAP: 'PATH_TRAVERSAL', cache key: 'attack:path traversal:patternId'.
 *   Model Identifier Format: 'path-traversal-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'directory traversal'; common in file downloads in DnDHubs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Path Traversal';
 *   // e.g., accessing config files in DOMSpec storage.
 *
 * - 'Excessive Allocation': An attack causing excessive memory or resource allocation to exhaust resources.
 *   Classifications: WASC-41 (XML Attribute Blowup); CAPEC-229; CWE-770; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'excessive allocation', camelCase: 'excessiveAllocation', snake_case: 'excessive_allocation', ALL_CAP: 'EXCESSIVE_ALLOCATION', cache key: 'attack:excessive allocation:patternId'.
 *   Model Identifier Format: 'excessive-allocation-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'resource exhaustion'; used in XML parsing in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Excessive Allocation';
 *   // e.g., large allocations in HealthOrb data processing.
 *
 * - 'Resource Leak Exposure': An attack exploiting leaked resources like files or memory to gain information.
 *   Classifications: WASC-15 (Information Leakage); CAPEC-118; CWE-200; aligns with OWASP A09:2021-Security Logging and Monitoring Failures.
 *   Identifiers: lowercase: 'resource leak exposure', camelCase: 'resourceLeakExposure', snake_case: 'resource_leak_exposure', ALL_CAP: 'RESOURCE_LEAK_EXPOSURE', cache key: 'attack:resource leak exposure:patternId'.
 *   Model Identifier Format: 'resource-leak-exposure-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'info leak'; exposes sensitive data in DnDHubs logs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Resource Leak Exposure';
 *   // e.g., leaking tokens in Trakfox errors.
 *
 * - 'Email Injection': An attack injecting commands into email headers or bodies to spoof or relay emails.
 *   Classifications: WASC-30 (Mail Command Injection); CAPEC-134; CWE-74; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'email injection', camelCase: 'emailInjection', snake_case: 'email_injection', ALL_CAP: 'EMAIL_INJECTION', cache key: 'attack:email injection:patternId'.
 *   Model Identifier Format: 'email-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'mail injection'; used in contact forms in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Email Injection';
 *   // e.g., header injection in DOMSpec mailers.
 *
 * - 'LDAP Injection': An attack injecting LDAP statements to manipulate directory services.
 *   Classifications: WASC-29; CAPEC-136; CWE-90; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'ldap injection', camelCase: 'ldapInjection', snake_case: 'ldap_injection', ALL_CAP: 'LDAP_INJECTION', cache key: 'attack:ldap injection:patternId'.
 *   Model Identifier Format: 'ldap-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'LDAPi'; exploited in auth systems in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'LDAP Injection';
 *   // e.g., query manipulation in DnDHubs directories.
 *
 * - 'Content Spoofing': An attack spoofing content to deceive users, often via parameter injection.
 *   Classifications: WASC-12; CAPEC-148; CWE-345; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'content spoofing', camelCase: 'contentSpoofing', snake_case: 'content_spoofing', ALL_CAP: 'CONTENT_SPOOFING', cache key: 'attack:content spoofing:patternId'.
 *   Model Identifier Format: 'content-spoofing-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'text injection'; used in phishing pages in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Content Spoofing';
 *   // e.g., fake content in Trakfox UI.
 *
 * - 'Fake the Source of Data': An attack forging data sources to bypass validation or spoof origin.
 *   Classifications: WASC-38 (URL Redirector Abuse); CAPEC-194; CWE-346; aligns with OWASP A08:2021-Software and Data Integrity Failures.
 *   Identifiers: lowercase: 'fake the source of data', camelCase: 'fakeTheSourceOfData', snake_case: 'fake_the_source_of_data', ALL_CAP: 'FAKE_THE_SOURCE_OF_DATA', cache key: 'attack:fake the source of data:patternId'.
 *   Model Identifier Format: 'fake-the-source-of-data-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'origin spoofing'; exploited in redirects in DnDHubs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Fake the Source of Data';
 *   // e.g., spoofing sources in DOMSpec APIs.
 *
 * - 'Exponential Data Expansion': An attack causing exponential resource consumption via data expansion.
 *   Classifications: WASC-42 (XML Entity Expansion); CAPEC-197; CWE-776; aligns with OWASP A04:2021-Insecure Design.
 *   Identifiers: lowercase: 'exponential data expansion', camelCase: 'exponentialDataExpansion', snake_case: 'exponential_data_expansion', ALL_CAP: 'EXPONENTIAL_DATA_EXPANSION', cache key: 'attack:exponential data expansion:patternId'.
 *   Model Identifier Format: 'exponential-data-expansion-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'billion laughs attack'; used in XML DoS in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Exponential Data Expansion';
 *   // e.g., entity expansion in HealthOrb XML.
 *
 * - 'Abuse Existing Functionality': An attack abusing legitimate features for malicious purposes.
 *   Classifications: WASC-1; CAPEC-210; CWE-506; aligns with OWASP A04:2021-Insecure Design.
 *   Identifiers: lowercase: 'abuse existing functionality', camelCase: 'abuseExistingFunctionality', snake_case: 'abuse_existing_functionality', ALL_CAP: 'ABUSE_EXISTING_FUNCTIONALITY', cache key: 'attack:abuse existing functionality:patternId'.
 *   Model Identifier Format: 'abuse-existing-functionality-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'abuse of functionality'; misused features in DnDHubs workflows.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Abuse Existing Functionality';
 *   // e.g., abusing APIs in DOMSpec.
 *
 * - 'XML Routing Detour Attacks': An attack detouring XML messages to unauthorized endpoints.
 *   Classifications: WASC-32 (Routing Detour); CAPEC-219; CWE-441; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'xml routing detour attacks', camelCase: 'xmlRoutingDetourAttacks', snake_case: 'xml_routing_detour_attacks', ALL_CAP: 'XML_ROUTING_DETOUR_ATTACKS', cache key: 'attack:xml routing detour attacks:patternId'.
 *   Model Identifier Format: 'xml-routing-detour-attacks-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'routing detour'; rerouting messages in Trakfox XML services.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'XML Routing Detour Attacks';
 *   // e.g., detouring in HealthOrb integrations.
 *
 * - 'Data Serialization External Entities Blowup': An attack using external entities in serialized data to cause DoS or data exposure.
 *   Classifications: WASC-43 (XML External Entities); CAPEC-221; CWE-611; aligns with OWASP A04:2021-Insecure Design.
 *   Identifiers: lowercase: 'data serialization external entities blowup', camelCase: 'dataSerializationExternalEntitiesBlowup', snake_case: 'data_serialization_external_entities_blowup', ALL_CAP: 'DATA_SERIALIZATION_EXTERNAL_ENTITIES_BLOWUP', cache key: 'attack:data serialization external entities blowup:patternId'.
 *   Model Identifier Format: 'data-serialization-external-entities-blowup-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'XXE in serialization'; exploited in deserialization in DnDHubs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Data Serialization External Entities Blowup';
 *   // e.g., entity blowup in DOMSpec data.
 *
 * - 'Fingerprinting': An attack gathering information about systems or applications to aid further attacks.
 *   Classifications: WASC-45; CAPEC-224; CWE-200; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'fingerprinting', camelCase: 'fingerprinting', snake_case: 'fingerprinting', ALL_CAP: 'FINGERPRINTING', cache key: 'attack:fingerprinting:patternId'.
 *   Model Identifier Format: 'fingerprinting-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'reconnaissance'; used for version detection in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Fingerprinting';
 *   // e.g., app fingerprinting in HealthOrb.
 *
 * - 'Sustained Client Engagement': An attack keeping client connections open to exhaust resources.
 *   Classifications: WASC-21 (Insufficient Anti-Automation); CAPEC-227; CWE-799; aligns with OWASP A04:2021-Insecure Design.
 *   Identifiers: lowercase: 'sustained client engagement', camelCase: 'sustainedClientEngagement', snake_case: 'sustained_client_engagement', ALL_CAP: 'SUSTAINED_CLIENT_ENGAGEMENT', cache key: 'attack:sustained client engagement:patternId'.
 *   Model Identifier Format: 'sustained-client-engagement-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'slowloris'; DoS via open connections in DnDHubs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Sustained Client Engagement';
 *   // e.g., resource exhaustion in Trakfox servers.
 *
 * - 'Serialized Data Parameter Blowup': An attack using serialized data to cause excessive allocation.
 *   Classifications: WASC-41 (XML Attribute Blowup); CAPEC-229; CWE-770; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'serialized data parameter blowup', camelCase: 'serializedDataParameterBlowup', snake_case: 'serialized_data_parameter_blowup', ALL_CAP: 'SERIALIZED_DATA_PARAMETER_BLOWUP', cache key: 'attack:serialized data parameter blowup:patternId'.
 *   Model Identifier Format: 'serialized-data-parameter-blowup-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'deserialization blowup'; used in object deserialization in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Serialized Data Parameter Blowup';
 *   // e.g., blowup in DOMSpec serialization.
 *
 * - 'XML Injection': An attack injecting malicious XML to alter document structure or execute code.
 *   Classifications: WASC-23; CAPEC-201; CWE-91; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'xml injection', camelCase: 'xmlInjection', snake_case: 'xml_injection', ALL_CAP: 'XML_INJECTION', cache key: 'attack:xml injection:patternId'.
 *   Model Identifier Format: 'xml-injection-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'XMLi'; manipulated XML in Trakfox configs.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'XML Injection';
 *   // e.g., injecting tags in DnDHubs XML.
 *
 * - 'Remote Code Inclusion': An attack including remote code to execute arbitrary scripts.
 *   Classifications: WASC-5 (Remote File Inclusion); CAPEC-253; CWE-829; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'remote code inclusion', camelCase: 'remoteCodeInclusion', snake_case: 'remote_code_inclusion', ALL_CAP: 'REMOTE_CODE_INCLUSION', cache key: 'attack:remote code inclusion:patternId'.
 *   Model Identifier Format: 'remote-code-inclusion-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'RFI'; remote file includes in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'Remote Code Inclusion';
 *   // e.g., including malicious files in DOMSpec.
 *
 * - 'SOAP Array Overflow': An attack overflowing SOAP arrays to cause DoS or code execution.
 *   Classifications: WASC-35; CAPEC-255; CWE-120; aligns with OWASP A03:2021-Injection.
 *   Identifiers: lowercase: 'soap array overflow', camelCase: 'soapArrayOverflow', snake_case: 'soap_array_overflow', ALL_CAP: 'SOAP_ARRAY_OVERFLOW', cache key: 'attack:soap array overflow:patternId'.
 *   Model Identifier Format: 'soap-array-overflow-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'SOAP overflow'; targeted at web services in Trakfox.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'SOAP Array Overflow';
 *   // e.g., array overflows in DnDHubs SOAP APIs.
 *
 * - 'HTTP Response Smuggling': An attack smuggling responses to poison caches or bypass controls.
 *   Classifications: WASC-27; CAPEC-273; CWE-113; aligns with OWASP A05:2021-Security Misconfiguration.
 *   Identifiers: lowercase: 'http response smuggling', camelCase: 'httpResponseSmuggling', snake_case: 'http_response_smuggling', ALL_CAP: 'HTTP_RESPONSE_SMUGGLING', cache key: 'attack:http response smuggling:patternId'.
 *   Model Identifier Format: 'http-response-smuggling-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'response smuggling'; similar to request smuggling in HealthOrb.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'HTTP Response Smuggling';
 *   // e.g., smuggling responses in DOMSpec proxies.
 *
 * - 'unknown': Fallback for unspecified or unknown threats.
 *   Classifications: General fallback; aligns with various OWASP categories as needed.
 *   Identifiers: lowercase: 'unknown', camelCase: 'unknown', snake_case: 'unknown', ALL_CAP: 'UNKNOWN', cache key: 'attack:unknown:patternId'.
 *   Model Identifier Format: 'unknown-{patternId}-{timestamp}'.
 *   Variations and Use Cases: Used for uncategorized threats in Trakfox reporting.
 *   @example
 *   const threatType: ThreatClassificationTaxonomy = 'unknown';
 *   // e.g., handling unknown attacks in DnDHubs monitoring.
 */
export type WASCThreatClassificationTaxonomy = 'HTTP Request Smuggling' | 'HTTP Response Splitting' | 'Embedding NULL Bytes' | 'Session Credential Falsification through Prediction' | 'Session Fixation' | 'Cross Site Request Forgery' | 'Cross-Site Scripting (XSS)' | 'SQL Injection' | 'String Format Overflow in syslog()' | 'XPath Injection' | 'XQuery Injection' | 'Forceful Browsing' | 'OS Command Injection' | 'Forced Integer Overflow' | 'Overflow Buffers' | 'Server Side Include (SSI) Injection' | 'HTTP Request Splitting' | 'Brute Force' | 'Flooding' | 'Path Traversal' | 'Excessive Allocation' | 'Resource Leak Exposure' | 'Email Injection' | 'LDAP Injection' | 'Content Spoofing' | 'Fake the Source of Data' | 'Exponential Data Expansion' | 'Abuse Existing Functionality' | 'XML Routing Detour Attacks' | 'Data Serialization External Entities Blowup' | 'Fingerprinting' | 'Sustained Client Engagement' | 'Serialized Data Parameter Blowup' | 'XML Injection' | 'Remote Code Inclusion' | 'SOAP Array Overflow' | 'HTTP Response Smuggling' | 'unknown';