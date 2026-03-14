/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/threat-chain-product-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ThreatChainProductTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ThreatChainProductTaxonomy
 * Union type representing ThreatChainProductTaxonomy in the DOMSpec ecosystem.
 * Defines products within the ThreatChain suite for cybersecurity workflows, aligned with frameworks like NIST Cybersecurity Framework (CSF) 2.0, OWASP Cheat Sheets, and ISO/IEC 27001. This taxonomy supports configuration of threat management tools in DNDHUBS platforms, such as Trakfox security pipelines, HealthOrb compliance modules, and DnDHubs marketplace integrations, enabling structured application security, analysis, and training processes.
 *
 * - 'TesterPro': Product for comprehensive application testing, including vulnerability scanning and penetration testing.
 *   Classifications: OWASP Testing Guide; NIST SP 800-115 (Information Security Testing and Assessment); ISO/IEC 27001 (A.12.6 Technical Vulnerability Management).
 *   Identifiers: lowercase: 'testerpro', camelCase: 'testerProProduct', snake_case: 'tester_pro_product', ALL_CAP: 'TESTERPRO', cache key: 'product:testerpro:chainId'.
 *   Model Identifier Format: 'testerpro-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'app tester' or 'vuln scanner'; used in Trakfox beta for automated app security scans or HealthOrb DHIS2 for testing data entry forms against injection attacks.
 *   @example
 *   // Configuring TesterPro in a security pipeline
 *   const pipelineConfig = { product: 'TesterPro', targets: ['web-app', 'api-endpoint'] };
 *
 * - 'AnalyzerSuite': Suite for in-depth security analysis, covering static and dynamic code analysis.
 *   Classifications: OWASP Code Review Guide; NIST SP 800-53 (SA-11 Developer Security Testing and Evaluation); ISO/IEC 27001 (A.14.2.8 System Security Testing).
 *   Identifiers: lowercase: 'analyzersuite', camelCase: 'analyzerSuiteProduct', snake_case: 'analyzer_suite_product', ALL_CAP: 'ANALYZERSUITE', cache key: 'product:analyzersuite:chainId'.
 *   Model Identifier Format: 'analyzersuite-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'code analyzer' or 'SAST/DAST tool'; applied in DnDHubs marketplace for source code audits or Trakfox for runtime behavior analysis in production environments.
 *   @example
 *   // Running analysis with AnalyzerSuite
 *   analyzeCode({ product: 'AnalyzerSuite', source: 'repo/main.js' });
 *
 * - 'ModelForge': Tool for threat modeling, facilitating identification and mitigation of potential threats.
 *   Classifications: OWASP Threat Modeling Cheat Sheet; NIST SP 800-154 (Guide to Data-Centric System Threat Modeling); STRIDE Methodology.
 *   Identifiers: lowercase: 'modelforge', camelCase: 'modelForgeProduct', snake_case: 'model_forge_product', ALL_CAP: 'MODELFORGE', cache key: 'product:modelforge:chainId'.
 *   Model Identifier Format: 'modelforge-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'threat modeler' or 'risk diagramming'; used in HealthOrb for modeling threats to patient data flows or Trakfox for architectural reviews in app development.
 *   @example
 *   // Building a threat model
 *   const model = createThreatModel({ product: 'ModelForge', components: ['database', 'api'] });
 *
 * - 'RequirementsShield': Product for securing requirements engineering, ensuring security is built into specs.
 *   Classifications: OWASP Secure Requirements; NIST SP 800-53 (SA-15 Development Process, Standards, and Tools); ISO/IEC 27001 (A.14.1 Security Requirements of Information Systems).
 *   Identifiers: lowercase: 'requirementsshield', camelCase: 'requirementsShieldProduct', snake_case: 'requirements_shield_product', ALL_CAP: 'REQUIREMENTSSHIELD', cache key: 'product:requirementsshield:chainId'.
 *   Model Identifier Format: 'requirementsshield-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'req protector' or 'secure specs'; integrated in DnDHubs project planning for compliance checks or Trakfox for user story validation against security criteria.
 *   @example
 *   // Validating requirements
 *   validateReqs({ product: 'RequirementsShield', specs: ['auth-mfa', 'data-encryption'] });
 *
 * - 'EvalGuard': Tool for conducting security evaluations and assessments.
 *   Classifications: OWASP Evaluation Criteria; NIST SP 800-53A (Assessing Security and Privacy Controls); ISO/IEC 27001 (A.18.2 Compliance Reviews).
 *   Identifiers: lowercase: 'evalguard', camelCase: 'evalGuardProduct', snake_case: 'eval_guard_product', ALL_CAP: 'EVALGUARD', cache key: 'product:evalguard:chainId'.
 *   Model Identifier Format: 'evalguard-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'assessment tool' or 'risk evaluator'; used in HealthOrb for periodic security audits or Trakfox beta for third-party vendor evaluations.
 *   @example
 *   // Performing an evaluation
 *   const report = runEvaluation({ product: 'EvalGuard', scope: 'full-system' });
 *
 * - 'ReportMaster': Product for generating detailed security reports and dashboards.
 *   Classifications: OWASP Reporting Formats; NIST SP 800-137 (Information Security Continuous Monitoring); ISO/IEC 27001 (A.16.1.6 Reporting Information Security Weaknesses).
 *   Identifiers: lowercase: 'reportmaster', camelCase: 'reportMasterProduct', snake_case: 'report_master_product', ALL_CAP: 'REPORTMASTER', cache key: 'product:reportmaster:chainId'.
 *   Model Identifier Format: 'reportmaster-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'report generator' or 'compliance reporter'; applied in DnDHubs for executive summaries or Trakfox for automated vulnerability reports.
 *   @example
 *   // Generating a report
 *   generateReport({ product: 'ReportMaster', data: scanResults });
 *
 * - 'EduForge': Platform for cybersecurity training and education modules.
 *   Classifications: OWASP Education Projects; NIST SP 800-50 (Building an Information Technology Security Awareness and Training Program); ISO/IEC 27001 (A.7.2.2 Information Security Awareness, Education and Training).
 *   Identifiers: lowercase: 'eduforge', camelCase: 'eduForgeProduct', snake_case: 'edu_forge_product', ALL_CAP: 'EDUFORGE', cache key: 'product:eduforge:chainId'.
 *   Model Identifier Format: 'eduforge-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'training hub' or 'security educator'; used in HealthOrb for staff compliance training or Trakfox for developer workshops on secure coding.
 *   @example
 *   // Assigning training
 *   assignModule({ product: 'EduForge', user: 'dev-team', topic: 'OWASP Top 10' });
 *
 * - 'Prioritizer': Tool for prioritizing security risks and remediation efforts.
 *   Classifications: OWASP Risk Rating Methodology; NIST SP 800-30 (Guide for Conducting Risk Assessments); DREAD Methodology.
 *   Identifiers: lowercase: 'prioritizer', camelCase: 'prioritizerProduct', snake_case: 'prioritizer_product', ALL_CAP: 'PRIORITIZER', cache key: 'product:prioritizer:chainId'.
 *   Model Identifier Format: 'prioritizer-{chainType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'risk ranker' or 'remediation planner'; integrated in DnDHubs incident response for triage or Trakfox for backlog prioritization in sprints.
 *   @example
 *   // Prioritizing vulnerabilities
 *   const priorities = prioritize({ product: 'Prioritizer', vulns: [{ id: 'CVE-123', severity: 'high' }] });
 */
export type ThreatChainProductTaxonomy = 'TesterPro' | 'AnalyzerSuite' | 'ModelForge' | 'RequirementsShield' | 'EvalGuard' | 'ReportMaster' | 'EduForge' | 'Prioritizer';