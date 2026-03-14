/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/security/attack-lifecycle-state-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/AttackLifecycleStateTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20AttackLifecycleStateTaxonomy
 * Union type representing AttackLifecycleStateTaxonomy in the DOMSpec ecosystem.
 * Defines stages in the attack lifecycle, aligned with frameworks like Lockheed Martin's Cyber Kill Chain and MITRE ATT&CK, for modeling security incidents, threat intelligence, and incident response workflows in DNDHUBS platforms such as Trakfox security modules or HealthOrb threat detection integrations. This taxonomy supports consistent tracking of adversary behaviors, from initial reconnaissance to post-incident recovery, enabling structured analytics, logging, and automated response configurations.
 *
 * - 'reconnaissance': Initial phase where attackers gather information about the target, such as identifying vulnerabilities, users, or network structures.
 *   Classifications: Cyber Kill Chain (Stage 1); MITRE ATT&CK (Reconnaissance tactic); ISO/IEC 27001 (threat intelligence gathering).
 *   Identifiers: lowercase: 'reconnaissance', camelCase: 'reconnaissanceState', snake_case: 'reconnaissance_state', ALL_CAP: 'RECONNAISSANCE', cache key: 'state:reconnaissance:lifecycleId'.
 *   Model Identifier Format: 'reconnaissance-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'scanning' or 'footprinting'; scenarios include passive OSINT collection in DNDHUBS marketplace vulnerability assessments or active port scanning in Trakfox beta security audits.
 *   @example 
 *   // Logging reconnaissance activity in a security event
 *   const event: SecurityEvent = { state: 'reconnaissance', details: 'IP scanning detected' };
 *
 * - 'weaponization': Phase involving the creation of malware or exploits tailored to the target's vulnerabilities.
 *   Classifications: Cyber Kill Chain (Stage 2); MITRE ATT&CK (Resource Development tactic); ISO/IEC 27001 (exploit development).
 *   Identifiers: lowercase: 'weaponization', camelCase: 'weaponizationState', snake_case: 'weaponization_state', ALL_CAP: 'WEAPONIZATION', cache key: 'state:weaponization:lifecycleId'.
 *   Model Identifier Format: 'weaponization-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'payload creation'; used in threat modeling for custom exploit kits in HealthOrb DHIS2 data breach simulations or ransomware assembly in DnDHubs ethical hacking tools.
 *   @example
 *   // Simulating weaponization in a threat emulation script
 *   function emulateWeaponization(vuln: Vulnerability) { return { payload: `Exploit for ${vuln.id}` }; }
 *
 * - 'delivery': Distribution of the weaponized payload to the target, often via email, web, or physical media.
 *   Classifications: Cyber Kill Chain (Stage 3); MITRE ATT&CK (Initial Access tactic); ISO/IEC 27001 (delivery vectors).
 *   Identifiers: lowercase: 'delivery', camelCase: 'deliveryState', snake_case: 'delivery_state', ALL_CAP: 'DELIVERY', cache key: 'state:delivery:lifecycleId'.
 *   Model Identifier Format: 'delivery-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'transmission'; common in phishing campaigns within Trakfox user onboarding security checks or drive-by downloads in DnDHubs web app defenses.
 *   @example
 *   // Detecting delivery attempts in email gateway
 *   if (email.attachments) { logState('delivery', 'Potential phishing detected'); }
 *
 * - 'exploitation': Execution of the payload to exploit a vulnerability and gain initial access.
 *   Classifications: Cyber Kill Chain (Stage 4); MITRE ATT&CK (Execution tactic); ISO/IEC 27001 (vulnerability exploitation).
 *   Identifiers: lowercase: 'exploitation', camelCase: 'exploitationState', snake_case: 'exploitation_state', ALL_CAP: 'EXPLOITATION', cache key: 'state:exploitation:lifecycleId'.
 *   Model Identifier Format: 'exploitation-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'breach'; applied in zero-day exploits during HealthOrb patient data access attempts or buffer overflows in Trakfox API endpoints.
 *   @example
 *   // Monitoring for exploitation in IDS
 *   alertOnExploit({ state: 'exploitation', target: 'API endpoint' });
 *
 * - 'installation': Installation of persistent access mechanisms, such as backdoors or malware.
 *   Classifications: Cyber Kill Chain (Stage 5); MITRE ATT&CK (Persistence tactic); ISO/IEC 27001 (persistence mechanisms).
 *   Identifiers: lowercase: 'installation', camelCase: 'installationState', snake_case: 'installation_state', ALL_CAP: 'INSTALLATION', cache key: 'state:installation:lifecycleId'.
 *   Model Identifier Format: 'installation-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'implantation'; used for rootkit deployments in DnDHubs infrastructure monitoring or trojan installations in Trakfox cloud environments.
 *   @example
 *   // Post-installation persistence check
 *   scanForPersistence({ state: 'installation', artifacts: ['backdoor.exe'] });
 *
 * - 'command': Establishment of command and control (C2) channels for remote attacker communication.
 *   Classifications: Cyber Kill Chain (Stage 6, Command and Control); MITRE ATT&CK (Command and Control tactic); ISO/IEC 27001 (C2 infrastructure).
 *   Identifiers: lowercase: 'command', camelCase: 'commandState', snake_case: 'command_state', ALL_CAP: 'COMMAND', cache key: 'state:command:lifecycleId'.
 *   Model Identifier Format: 'command-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'C2' or 'beaconing'; scenarios include DNS tunneling in HealthOrb network defenses or HTTP callbacks in Trakfox incident response.
 *   @example
 *   // Blocking C2 traffic
 *   firewallRule({ state: 'command', domain: 'malicious-c2.com' });
 *
 * - 'execution': Carrying out the attacker's objectives, such as data theft or system disruption.
 *   Classifications: Cyber Kill Chain (Stage 7, Actions on Objectives); MITRE ATT&CK (Execution tactic extension); ISO/IEC 27001 (objective fulfillment).
 *   Identifiers: lowercase: 'execution', camelCase: 'executionState', snake_case: 'execution_state', ALL_CAP: 'EXECUTION', cache key: 'state:execution:lifecycleId'.
 *   Model Identifier Format: 'execution-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'actions'; used in ransomware encryption during DnDHubs data protection simulations or lateral movement in Trakfox internal networks.
 *   @example
 *   // Responding to execution phase
 *   isolateSystem({ state: 'execution', impact: 'Data encryption detected' });
 *
 * - 'exfiltration': Unauthorized extraction of data from the compromised system.
 *   Classifications: MITRE ATT&CK (Exfiltration tactic); ISO/IEC 27001 (data leakage); Extended Cyber Kill Chain.
 *   Identifiers: lowercase: 'exfiltration', camelCase: 'exfiltrationState', snake_case: 'exfiltration_state', ALL_CAP: 'EXFILTRATION', cache key: 'state:exfiltration:lifecycleId'.
 *   Model Identifier Format: 'exfiltration-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'data theft'; common in APT operations within HealthOrb sensitive data handling or cloud exfil in Trakfox storage audits.
 *   @example
 *   // Detecting exfiltration attempts
 *   monitorOutboundTraffic({ state: 'exfiltration', volume: 'High' });
 *
 * - 'impact': Realization of the attack's effects, such as denial of service or financial loss.
 *   Classifications: MITRE ATT&CK (Impact tactic); ISO/IEC 27001 (business impact); Extended Cyber Kill Chain.
 *   Identifiers: lowercase: 'impact', camelCase: 'impactState', snake_case: 'impact_state', ALL_CAP: 'IMPACT', cache key: 'state:impact:lifecycleId'.
 *   Model Identifier Format: 'impact-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'damage'; applied in DDoS attacks on DnDHubs services or integrity compromises in Trakfox user data.
 *   @example
 *   // Assessing impact
 *   calculateDamage({ state: 'impact', metrics: { downtime: '2 hours' } });
 *
 * - 'cleanup': Attacker's efforts to erase traces of the attack, such as deleting logs or tools.
 *   Classifications: Extended Cyber Kill Chain (post-compromise); MITRE ATT&CK (Defense Evasion tactic); ISO/IEC 27001 (anti-forensics).
 *   Identifiers: lowercase: 'cleanup', camelCase: 'cleanupState', snake_case: 'cleanup_state', ALL_CAP: 'CLEANUP', cache key: 'state:cleanup:lifecycleId'.
 *   Model Identifier Format: 'cleanup-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'covering tracks'; used in log tampering during HealthOrb forensic investigations or artifact removal in Trakfox breach responses.
 *   @example
 *   // Forensic analysis post-cleanup
 *   recoverArtifacts({ state: 'cleanup', evidence: 'Deleted logs' });
 *
 * - 'recovery': Defender's phase to restore systems, analyze the incident, and prevent recurrence.
 *   Classifications: Extended Cyber Kill Chain (response); NIST Cybersecurity Framework (Recover function); ISO/IEC 27001 (incident recovery).
 *   Identifiers: lowercase: 'recovery', camelCase: 'recoveryState', snake_case: 'recovery_state', ALL_CAP: 'RECOVERY', cache key: 'state:recovery:lifecycleId'.
 *   Model Identifier Format: 'recovery-{lifecycleType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'remediation'; scenarios include system restores in DnDHubs disaster recovery plans or patch applications in Trakfox post-incident reviews.
 *   @example
 *   // Initiating recovery procedures
 *   restoreBackup({ state: 'recovery', target: 'Compromised server' });
 */
export type AttackLifecycleStateTaxonomy = 'reconnaissance' | 'weaponization' | 'delivery' | 'exploitation' | 'installation' | 'command' | 'execution' | 'exfiltration' | 'impact' | 'cleanup' | 'recovery';