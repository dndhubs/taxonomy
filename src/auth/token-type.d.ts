/**
 * Union type representing TokenType in the DOMSpec ecosystem.
 * This taxonomy classifies various token types used for identity, access control, operations, and financial transactions within the Fluxr platform and related systems. It aligns with security best practices (e.g., OAuth 2.0, JWT standards) and supports modular extensions for ecosystem-specific needs like data pipelines and blockchain integrations. Tokens are categorized by security levels (LOW, MEDIUM, HIGH, ULTRA, CRITICAL) to guide usage in sensitive operations.
 *
 * - 'user': Basic user identity token for profile-related authentications.
 *   Classifications: Security: MEDIUM; Category: Profile Tokens (Identity-based).
 *   Identifiers: lowercase: 'user', camelCase: 'userToken', snake_case: 'user_token', ALL_CAP: 'USER', cache key: 'token:user:{id}'.
 *   Model Identifier Format: 'user-{userId}-{timestamp}' (kebab-case for database storage in systems like PostgreSQL or Redis).
 *   Variations and Use Cases: Synonyms like 'profile' or 'account'; used in user login flows, personalization, or Trakfox beta signup forms.
 *   Example Usage: Authenticating a user session in a web app via JWT payload, e.g., GET /api/user/profile.
 *
 * - 'asset': Machine or device identity token for asset management.
 *   Classifications: Security: MEDIUM; Category: Profile Tokens (Identity-based).
 *   Identifiers: lowercase: 'asset', camelCase: 'assetToken', snake_case: 'asset_token', ALL_CAP: 'ASSET', cache key: 'token:asset:{deviceId}'.
 *   Model Identifier Format: 'asset-{deviceType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'device' or 'iot'; applied in IoT integrations or HealthOrb DHIS2 device tracking.
 *   Example Usage: Registering a device in an API call, e.g., POST /api/assets/register.
 *
 * - 'vendor': Business identity token for vendor authentications.
 *   Classifications: Security: HIGH; Category: Profile Tokens (Identity-based).
 *   Identifiers: lowercase: 'vendor', camelCase: 'vendorToken', snake_case: 'vendor_token', ALL_CAP: 'VENDOR', cache key: 'token:vendor:{bizId}'.
 *   Model Identifier Format: 'vendor-{bizId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'supplier'; used in B2B marketplaces like DnDHubs vendor onboarding.
 *   Example Usage: Vendor API access, e.g., POST /api/vendors/update-inventory.
 *
 * - 'org': Enterprise identity token for organizational access.
 *   Classifications: Security: HIGH; Category: Profile Tokens (Identity-based).
 *   Identifiers: lowercase: 'org', camelCase: 'orgToken', snake_case: 'org_token', ALL_CAP: 'ORG', cache key: 'token:org:{orgId}'.
 *   Model Identifier Format: 'org-{orgId}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'company' or 'enterprise'; for multi-tenant systems in Trakfox enterprise features.
 *   Example Usage: Org-wide settings update, e.g., PATCH /api/org/settings.
 *
 * - 'derivation': Token for key derivation operations.
 *   Classifications: Security: MEDIUM; Category: Crypto Operational Tokens.
 *   Identifiers: lowercase: 'derivation', camelCase: 'derivationToken', snake_case: 'derivation_token', ALL_CAP: 'DERIVATION', cache key: 'token:derivation:{keyId}'.
 *   Model Identifier Format: 'derivation-{keyType}-{timestamp}'.
 *   Variations and Use Cases: Used in cryptographic libraries like Web Crypto API for deriveKey/deriveBits; synonyms like 'keygen'.
 *   Example Usage: Deriving encryption keys in a secure session.
 *
 * - 'wrapping': Token for key wrapping operations.
 *   Classifications: Security: MEDIUM; Category: Crypto Operational Tokens.
 *   Identifiers: lowercase: 'wrapping', camelCase: 'wrappingToken', snake_case: 'wrapping_token', ALL_CAP: 'WRAPPING', cache key: 'token:wrapping:{keyId}'.
 *   Model Identifier Format: 'wrapping-{keyType}-{timestamp}'.
 *   Variations and Use Cases: For secure key transport; aligns with NIST standards.
 *   Example Usage: Wrapping keys for storage or transmission.
 *
 * - 'encryption': Token for data encryption and decryption.
 *   Classifications: Security: MEDIUM; Category: Crypto Operational Tokens.
 *   Identifiers: lowercase: 'encryption', camelCase: 'encryptionToken', snake_case: 'encryption_token', ALL_CAP: 'ENCRYPTION', cache key: 'token:encryption:{dataId}'.
 *   Model Identifier Format: 'encryption-{dataType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'cipher'; used in data-at-rest protection.
 *   Example Usage: Encrypting user data before storage.
 *
 * - 'session': Temporary access token for sessions.
 *   Classifications: Security: LOW; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'session', camelCase: 'sessionToken', snake_case: 'session_token', ALL_CAP: 'SESSION', cache key: 'token:session:{sessionId}'.
 *   Model Identifier Format: 'session-{userId}-{timestamp}'.
 *   Variations and Use Cases: Short-lived tokens for web sessions.
 *   Example Usage: Maintaining user login state.
 *
 * - 'role': Role-based access token for organizations.
 *   Classifications: Security: MEDIUM; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'role', camelCase: 'roleToken', snake_case: 'role_token', ALL_CAP: 'ROLE', cache key: 'token:role:{roleId}'.
 *   Model Identifier Format: 'role-{roleName}-{timestamp}'.
 *   Variations and Use Cases: RBAC implementations; synonyms like 'permission'.
 *   Example Usage: Granting admin roles in a dashboard.
 *
 * - 'delegation': Third-party temporary access token.
 *   Classifications: Security: MEDIUM; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'delegation', camelCase: 'delegationToken', snake_case: 'delegation_token', ALL_CAP: 'DELEGATION', cache key: 'token:delegation:{delegateId}'.
 *   Model Identifier Format: 'delegation-{delegateId}-{timestamp}'.
 *   Variations and Use Cases: OAuth delegation flows.
 *   Example Usage: Allowing app access to user data.
 *
 * - 'api': API access token.
 *   Classifications: Security: HIGH; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'api', camelCase: 'apiToken', snake_case: 'api_token', ALL_CAP: 'API', cache key: 'token:api:{apiKey}'.
 *   Model Identifier Format: 'api-{endpoint}-{timestamp}'.
 *   Variations and Use Cases: For RESTful APIs; long-lived keys.
 *   Example Usage: Authenticating API requests.
 *
 * - 'location': Geo-location access token.
 *   Classifications: Security: MEDIUM; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'location', camelCase: 'locationToken', snake_case: 'location_token', ALL_CAP: 'LOCATION', cache key: 'token:location:{geoId}'.
 *   Model Identifier Format: 'location-{latLong}-{timestamp}'.
 *   Variations and Use Cases: Privacy-sensitive location services.
 *   Example Usage: Accessing location-based features.
 *
 * - 'privileged': High-level system access token.
 *   Classifications: Security: ULTRA; Category: Access Control Tokens.
 *   Identifiers: lowercase: 'privileged', camelCase: 'privilegedToken', snake_case: 'privileged_token', ALL_CAP: 'PRIVILEGED', cache key: 'token:privileged:{systemId}'.
 *   Model Identifier Format: 'privileged-{accessLevel}-{timestamp}'.
 *   Variations and Use Cases: For admin overrides.
 *   Example Usage: System maintenance tasks.
 *
 * - 'datatransfer': Token for data transfer operations.
 *   Classifications: Security: HIGH; Category: Operation Tokens.
 *   Identifiers: lowercase: 'datatransfer', camelCase: 'dataTransferToken', snake_case: 'data_transfer_token', ALL_CAP: 'DATATRANSFER', cache key: 'token:datatransfer:{transferId}'.
 *   Model Identifier Format: 'datatransfer-{sourceDest}-{timestamp}'.
 *   Variations and Use Cases: Bulk data moves; aligns with GDPR transfer rules.
 *   Example Usage: ETL processes in Fluxr.
 *
 * - 'pointop': Token for reward and system points operations.
 *   Classifications: Security: LOW; Category: Operation Tokens.
 *   Identifiers: lowercase: 'pointop', camelCase: 'pointOpToken', snake_case: 'point_op_token', ALL_CAP: 'POINTOP', cache key: 'token:pointop:{pointId}'.
 *   Model Identifier Format: 'pointop-{operationType}-{timestamp}'.
 *   Variations and Use Cases: Loyalty programs.
 *   Example Usage: Awarding points in a game.
 *
 * - 'systemop': Token for system operations.
 *   Classifications: Security: ULTRA; Category: Operation Tokens.
 *   Identifiers: lowercase: 'systemop', camelCase: 'systemOpToken', snake_case: 'system_op_token', ALL_CAP: 'SYSTEMOP', cache key: 'token:systemop:{opId}'.
 *   Model Identifier Format: 'systemop-{opType}-{timestamp}'.
 *   Variations and Use Cases: Infrastructure management.
 *   Example Usage: Deploying updates.
 *
 * - 'recovery': Token for account recovery operations.
 *   Classifications: Security: ULTRA; Category: Administrative Tokens.
 *   Identifiers: lowercase: 'recovery', camelCase: 'recoveryToken', snake_case: 'recovery_token', ALL_CAP: 'RECOVERY', cache key: 'token:recovery:{userId}'.
 *   Model Identifier Format: 'recovery-{userId}-{timestamp}'.
 *   Variations and Use Cases: Password resets.
 *   Example Usage: Email recovery link.
 *
 * - 'audit': Token for system auditing.
 *   Classifications: Security: HIGH; Category: Administrative Tokens.
 *   Identifiers: lowercase: 'audit', camelCase: 'auditToken', snake_case: 'audit_token', ALL_CAP: 'AUDIT', cache key: 'token:audit:{logId}'.
 *   Model Identifier Format: 'audit-{eventType}-{timestamp}'.
 *   Variations and Use Cases: Compliance logging.
 *   Example Usage: Querying audit trails.
 *
 * - 'fluxraccess': General Fluxr data access token.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxraccess', camelCase: 'fluxrAccessToken', snake_case: 'fluxr_access_token', ALL_CAP: 'FLUXRACCESS', cache key: 'token:fluxraccess:{dataId}'.
 *   Model Identifier Format: 'fluxraccess-{resource}-{timestamp}'.
 *   Variations and Use Cases: Data layer access in Fluxr.
 *   Example Usage: Reading Fluxr datasets.
 *
 * - 'fluxrpipeline': Token for pipeline execution.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrpipeline', camelCase: 'fluxrPipelineToken', snake_case: 'fluxr_pipeline_token', ALL_CAP: 'FLUXRPIPELINE', cache key: 'token:fluxrpipeline:{pipelineId}'.
 *   Model Identifier Format: 'fluxrpipeline-{pipelineName}-{timestamp}'.
 *   Variations and Use Cases: Workflow automation.
 *   Example Usage: Running ETL pipelines.
 *
 * - 'fluxrprefetch': Token for prefetch operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrprefetch', camelCase: 'fluxrPrefetchToken', snake_case: 'fluxr_prefetch_token', ALL_CAP: 'FLUXRPREFETCH', cache key: 'token:fluxrprefetch:{queryId}'.
 *   Model Identifier Format: 'fluxrprefetch-{query}-{timestamp}'.
 *   Variations and Use Cases: Data preloading.
 *   Example Usage: Prefetching UI data.
 *
 * - 'fluxrtransform': Token for data transformation.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrtransform', camelCase: 'fluxrTransformToken', snake_case: 'fluxr_transform_token', ALL_CAP: 'FLUXRTRANSFORM', cache key: 'token:fluxrtransform:{transformId}'.
 *   Model Identifier Format: 'fluxrtransform-{transformType}-{timestamp}'.
 *   Variations and Use Cases: Data munging.
 *   Example Usage: Transforming JSON to CSV.
 *
 * - 'fluxrgovernance': Token for data governance operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrgovernance', camelCase: 'fluxrGovernanceToken', snake_case: 'fluxr_governance_token', ALL_CAP: 'FLUXRGOVERNANCE', cache key: 'token:fluxrgovernance:{policyId}'.
 *   Model Identifier Format: 'fluxrgovernance-{policy}-{timestamp}'.
 *   Variations and Use Cases: Compliance enforcement.
 *   Example Usage: Applying data policies.
 *
 * - 'fluxradapter': Token for adapter management.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxradapter', camelCase: 'fluxrAdapterToken', snake_case: 'fluxr_adapter_token', ALL_CAP: 'FLUXRADAPTER', cache key: 'token:fluxradapter:{adapterId}'.
 *   Model Identifier Format: 'fluxradapter-{adapterType}-{timestamp}'.
 *   Variations and Use Cases: Connector configs.
 *   Example Usage: Integrating external APIs.
 *
 * - 'fluxrplugin': Token for plugin operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrplugin', camelCase: 'fluxrPluginToken', snake_case: 'fluxr_plugin_token', ALL_CAP: 'FLUXRPLUGIN', cache key: 'token:fluxrplugin:{pluginId}'.
 *   Model Identifier Format: 'fluxrplugin-{pluginName}-{timestamp}'.
 *   Variations and Use Cases: Extensibility.
 *   Example Usage: Loading custom plugins.
 *
 * - 'fluxrmarket': Token for marketplace interactions.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrmarket', camelCase: 'fluxrMarketToken', snake_case: 'fluxr_market_token', ALL_CAP: 'FLUXRMARKET', cache key: 'token:fluxrmarket:{itemId}'.
 *   Model Identifier Format: 'fluxrmarket-{item}-{timestamp}'.
 *   Variations and Use Cases: E-commerce in DnDHubs.
 *   Example Usage: Purchasing assets.
 *
 * - 'fluxranalytics': Token for analytics and monitoring.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxranalytics', camelCase: 'fluxrAnalyticsToken', snake_case: 'fluxr_analytics_token', ALL_CAP: 'FLUXRANALYTICS', cache key: 'token:fluxranalytics:{metricId}'.
 *   Model Identifier Format: 'fluxranalytics-{metric}-{timestamp}'.
 *   Variations and Use Cases: Dashboards.
 *   Example Usage: Querying usage stats.
 *
 * - 'fluxrstream': Token for stream processing.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrstream', camelCase: 'fluxrStreamToken', snake_case: 'fluxr_stream_token', ALL_CAP: 'FLUXRSTREAM', cache key: 'token:fluxrstream:{streamId}'.
 *   Model Identifier Format: 'fluxrstream-{streamType}-{timestamp}'.
 *   Variations and Use Cases: Real-time data flows.
 *   Example Usage: Kafka-like streams.
 *
 * - 'fluxrbatch': Token for batch processing.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrbatch', camelCase: 'fluxrBatchToken', snake_case: 'fluxr_batch_token', ALL_CAP: 'FLUXRBATCH', cache key: 'token:fluxrbatch:{batchId}'.
 *   Model Identifier Format: 'fluxrbatch-{batchSize}-{timestamp}'.
 *   Variations and Use Cases: Scheduled jobs.
 *   Example Usage: Nightly data batches.
 *
 * - 'fluxrrealtime': Token for real-time operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrrealtime', camelCase: 'fluxrRealtimeToken', snake_case: 'fluxr_realtime_token', ALL_CAP: 'FLUXRREALTIME', cache key: 'token:fluxrrealtime:{eventId}'.
 *   Model Identifier Format: 'fluxrrealtime-{event}-{timestamp}'.
 *   Variations and Use Cases: WebSockets.
 *   Example Usage: Live updates.
 *
 * - 'fluxrcache': Token for cache management.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrcache', camelCase: 'fluxrCacheToken', snake_case: 'fluxr_cache_token', ALL_CAP: 'FLUXRCACHE', cache key: 'token:fluxrcache:{cacheKey}'.
 *   Model Identifier Format: 'fluxrcache-{key}-{timestamp}'.
 *   Variations and Use Cases: Redis integrations.
 *   Example Usage: Caching query results.
 *
 * - 'fluxrsearch': Token for search operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrsearch', camelCase: 'fluxrSearchToken', snake_case: 'fluxr_search_token', ALL_CAP: 'FLUXRSEARCH', cache key: 'token:fluxrsearch:{queryId}'.
 *   Model Identifier Format: 'fluxrsearch-{query}-{timestamp}'.
 *   Variations and Use Cases: Elasticsearch.
 *   Example Usage: Full-text searches.
 *
 * - 'fluxrml': Token for ML platform integration.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrml', camelCase: 'fluxrMlToken', snake_case: 'fluxr_ml_token', ALL_CAP: 'FLUXRML', cache key: 'token:fluxrml:{modelId}'.
 *   Model Identifier Format: 'fluxrml-{model}-{timestamp}'.
 *   Variations and Use Cases: AI inferences.
 *   Example Usage: Running ML models.
 *
 * - 'fluxrblockchain': Token for blockchain data operations.
 *   Classifications: Security: MEDIUM; Category: Enhanced Fluxr-specific Tokens.
 *   Identifiers: lowercase: 'fluxrblockchain', camelCase: 'fluxrBlockchainToken', snake_case: 'fluxr_blockchain_token', ALL_CAP: 'FLUXRBLOCKCHAIN', cache key: 'token:fluxrblockchain:{txId}'.
 *   Model Identifier Format: 'fluxrblockchain-{chain}-{timestamp}'.
 *   Variations and Use Cases: Web3 integrations.
 *   Example Usage: Querying blockchain data.
 *
 * - 'pointtransfer': Token for transferring Loyalty Points between accounts or individuals.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'pointtransfer', camelCase: 'pointTransferToken', snake_case: 'point_transfer_token', ALL_CAP: 'POINTTRANSFER', cache key: 'token:pointtransfer:{transferId}'.
 *   Model Identifier Format: 'pointtransfer-{fromTo}-{timestamp}'.
 *   Variations and Use Cases: Loyalty rewards; domestic transfers.
 *   Example Usage: Transferring cashable loyalty points from one account to another domestically.
 *
 * - 'transaction': Token for generating a low-level security reference for financial transactions.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'transaction', camelCase: 'transactionToken', snake_case: 'transaction_token', ALL_CAP: 'TRANSACTION', cache key: 'token:transaction:{txId}'.
 *   Model Identifier Format: 'transaction-{txType}-{timestamp}'.
 *   Variations and Use Cases: Audit references.
 *   Example Usage: Associating a unique identifier with a financial transaction for audit or reconciliation purposes.
 *
 * - 'cashback': Token for processing cashback payments.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cashback', camelCase: 'cashbackToken', snake_case: 'cashback_token', ALL_CAP: 'CASHBACK', cache key: 'token:cashback:{paymentId}'.
 *   Model Identifier Format: 'cashback-{amount}-{timestamp}'.
 *   Variations and Use Cases: Post-purchase rewards.
 *   Example Usage: Paying a user cashback after purchase.
 *
 * - 'payment': Token for processing cash-based payments.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'payment', camelCase: 'paymentToken', snake_case: 'payment_token', ALL_CAP: 'PAYMENT', cache key: 'token:payment:{paymentId}'.
 *   Model Identifier Format: 'payment-{merchant}-{timestamp}'.
 *   Variations and Use Cases: In-store transactions.
 *   Example Usage: Paying a merchant at a physical store with cash.
 *
 * - 'withdrawal': Token for withdrawing physical cash from an account.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'withdrawal', camelCase: 'withdrawalToken', snake_case: 'withdrawal_token', ALL_CAP: 'WITHDRAWAL', cache key: 'token:withdrawal:{atmId}'.
 *   Model Identifier Format: 'withdrawal-{amount}-{timestamp}'.
 *   Variations and Use Cases: ATM operations.
 *   Example Usage: Withdrawing cash from an ATM.
 *
 * - 'cashtransfer': Token for transferring physical cash between accounts or individuals.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cashtransfer', camelCase: 'cashTransferToken', snake_case: 'cash_transfer_token', ALL_CAP: 'CASHTRANSFER', cache key: 'token:cashtransfer:{transferId}'.
 *   Model Identifier Format: 'cashtransfer-{fromTo}-{timestamp}'.
 *   Variations and Use Cases: Bank transfers.
 *   Example Usage: Transferring money from one bank account to another domestically.
 *
 * - 'cashrefund': Token for refunding cash for a returned product or service.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cashrefund', camelCase: 'cashRefundToken', snake_case: 'cash_refund_token', ALL_CAP: 'CASHREFUND', cache key: 'token:cashrefund:{refundId}'.
 *   Model Identifier Format: 'cashrefund-{item}-{timestamp}'.
 *   Variations and Use Cases: Returns processing.
 *   Example Usage: Refunding a customer after they return a defective item.
 *
 * - 'cardpayment': Token for processing payments using credit or debit cards.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cardpayment', camelCase: 'cardPaymentToken', snake_case: 'card_payment_token', ALL_CAP: 'CARDPAYMENT', cache key: 'token:cardpayment:{cardId}'.
 *   Model Identifier Format: 'cardpayment-{cardType}-{timestamp}'.
 *   Variations and Use Cases: Online purchases.
 *   Example Usage: Paying for an online purchase using a Visa card.
 *
 * - 'directdebit': Token for authorizing automatic withdrawals from a user's account.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'directdebit', camelCase: 'directDebitToken', snake_case: 'direct_debit_token', ALL_CAP: 'DIRECTDEBIT', cache key: 'token:directdebit:{subId}'.
 *   Model Identifier Format: 'directdebit-{subscription}-{timestamp}'.
 *   Variations and Use Cases: Recurring payments.
 *   Example Usage: Monthly subscription for a streaming service deducted from a bank account.
 *
 * - 'mobilepayment': Token for transactions using mobile wallets or apps.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'mobilepayment', camelCase: 'mobilePaymentToken', snake_case: 'mobile_payment_token', ALL_CAP: 'MOBILEPAYMENT', cache key: 'token:mobilepayment:{walletId}'.
 *   Model Identifier Format: 'mobilepayment-{app}-{timestamp}'.
 *   Variations and Use Cases: Contactless payments.
 *   Example Usage: Paying for coffee via Apple Pay or Google Pay.
 *
 * - 'intltransfer': Token for processing cross-border financial transfers.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'intltransfer', camelCase: 'intlTransferToken', snake_case: 'intl_transfer_token', ALL_CAP: 'INTLTRANSFER', cache key: 'token:intltransfer:{transferId}'.
 *   Model Identifier Format: 'intltransfer-{countries}-{timestamp}'.
 *   Variations and Use Cases: Remittances.
 *   Example Usage: Sending money internationally using a remittance service like Western Union.
 *
 * - 'cryptotransfer': Token for transferring cryptocurrencies between wallets.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cryptotransfer', camelCase: 'cryptoTransferToken', snake_case: 'crypto_transfer_token', ALL_CAP: 'CRYPTOTRANSFER', cache key: 'token:cryptotransfer:{walletId}'.
 *   Model Identifier Format: 'cryptotransfer-{coin}-{timestamp}'.
 *   Variations and Use Cases: Blockchain txns.
 *   Example Usage: Sending Bitcoin from one wallet to another.
 *
 * - 'cryptowithdrawal': Token for withdrawing cryptocurrency to an external wallet.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'cryptowithdrawal', camelCase: 'cryptoWithdrawalToken', snake_case: 'crypto_withdrawal_token', ALL_CAP: 'CRYPTOWITHDRAWAL', cache key: 'token:cryptowithdrawal:{walletId}'.
 *   Model Identifier Format: 'cryptowithdrawal-{coin}-{timestamp}'.
 *   Variations and Use Cases: Exchange withdrawals.
 *   Example Usage: Withdrawing Ethereum to a cold wallet.
 *
 * - 'topup': Token for funding or recharging a prepaid account balance.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'topup', camelCase: 'topupToken', snake_case: 'topup_token', ALL_CAP: 'TOPUP', cache key: 'token:topup:{accountId}'.
 *   Model Identifier Format: 'topup-{amount}-{timestamp}'.
 *   Variations and Use Cases: Prepaid reloads.
 *   Example Usage: Adding funds to a mobile wallet or gaming account.
 *
 * - 'loanpayment': Token for making payments toward a loan's principal or interest.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'loanpayment', camelCase: 'loanPaymentToken', snake_case: 'loan_payment_token', ALL_CAP: 'LOANPAYMENT', cache key: 'token:loanpayment:{loanId}'.
 *   Model Identifier Format: 'loanpayment-{loanId}-{timestamp}'.
 *   Variations and Use Cases: Installments.
 *   Example Usage: Monthly car loan installment payment.
 *
 * - 'loandisbursement': Token for issuing loan funds to a borrower.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'loandisbursement', camelCase: 'loanDisbursementToken', snake_case: 'loan_disbursement_token', ALL_CAP: 'LOANDISBURSEMENT', cache key: 'token:loandisbursement:{loanId}'.
 *   Model Identifier Format: 'loandisbursement-{loanId}-{timestamp}'.
 *   Variations and Use Cases: Fund releases.
 *   Example Usage: A bank disbursing a personal loan amount to the borrower's account.
 *
 * - 'rewardpayout': Token for distributing financial rewards, such as cashback or points.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'rewardpayout', camelCase: 'rewardPayoutToken', snake_case: 'reward_payout_token', ALL_CAP: 'REWARDPAYOUT', cache key: 'token:rewardpayout:{rewardId}'.
 *   Model Identifier Format: 'rewardpayout-{type}-{timestamp}'.
 *   Variations and Use Cases: Redemptions.
 *   Example Usage: Redeeming loyalty program points for a cash reward.
 *
 * - 'invoicepayment': Token for processing payments for goods or services rendered.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'invoicepayment', camelCase: 'invoicePaymentToken', snake_case: 'invoice_payment_token', ALL_CAP: 'INVOICEPAYMENT', cache key: 'token:invoicepayment:{invoiceId}'.
 *   Model Identifier Format: 'invoicepayment-{invoiceId}-{timestamp}'.
 *   Variations and Use Cases: B2B payments.
 *   Example Usage: Paying a vendor for an invoice using B2B payment systems.
 *
 * - 'taxpayment': Token for processing tax-related payments.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'taxpayment', camelCase: 'taxPaymentToken', snake_case: 'tax_payment_token', ALL_CAP: 'TAXPAYMENT', cache key: 'token:taxpayment:{taxId}'.
 *   Model Identifier Format: 'taxpayment-{taxType}-{timestamp}'.
 *   Variations and Use Cases: Compliance payments.
 *   Example Usage: Paying income tax or VAT via an online portal.
 *
 * - 'savingsdeposit': Token for depositing funds into a savings account.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'savingsdeposit', camelCase: 'savingsDepositToken', snake_case: 'savings_deposit_token', ALL_CAP: 'SAVINGSDEPOSIT', cache key: 'token:savingsdeposit:{accountId}'.
 *   Model Identifier Format: 'savingsdeposit-{amount}-{timestamp}'.
 *   Variations and Use Cases: Transfers to savings.
 *   Example Usage: Moving money from a checking account to a savings account.
 *
 * - 'savingswithdrawal': Token for withdrawing funds from a savings account.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'savingswithdrawal', camelCase: 'savingsWithdrawalToken', snake_case: 'savings_withdrawal_token', ALL_CAP: 'SAVINGSWITHDRAWAL', cache key: 'token:savingswithdrawal:{accountId}'.
 *   Model Identifier Format: 'savingswithdrawal-{amount}-{timestamp}'.
 *   Variations and Use Cases: Early withdrawals.
 *   Example Usage: Withdrawing money from a fixed deposit before maturity.
 *
 * - 'payroll': Token for distributing employee salaries or wages.
 *   Classifications: Security: HIGH; Category: Financial Transactions.
 *   Identifiers: lowercase: 'payroll', camelCase: 'payrollToken', snake_case: 'payroll_token', ALL_CAP: 'PAYROLL', cache key: 'token:payroll:{batchId}'.
 *   Model Identifier Format: 'payroll-{employeeId}-{timestamp}'.
 *   Variations and Use Cases: Salary disbursals.
 *   Example Usage: Monthly payroll processing by an employer to pay employees.
 *
 * - 'billpayment': Token used for settling utility, service, or subscription bills.
 *   Classifications: Security: MEDIUM; Category: Financial Transactions.
 *   Identifiers: lowercase: 'billpayment', camelCase: 'billPaymentToken', snake_case: 'bill_payment_token', ALL_CAP: 'BILLPAYMENT', cache key: 'token:billpayment:{billId}'.
 *   Model Identifier Format: 'billpayment-{billType}-{timestamp}'.
 *   Variations and Use Cases: Utility payments.
 *   Example Usage: Payment of a monthly electricity bill, internet service, or streaming subscription.
 *
 * - 'master': Root system access token.
 *   Classifications: Security: CRITICAL; Category: Root Token.
 *   Identifiers: lowercase: 'master', camelCase: 'masterToken', snake_case: 'master_token', ALL_CAP: 'MASTER', cache key: 'token:master:{systemId}'.
 *   Model Identifier Format: 'master-{access}-{timestamp}'.
 *   Variations and Use Cases: God-mode access; restricted use.
 *   Example Usage: Emergency system overrides.
 */
export type TokenTypeTaxonomy = CoreTokenType | CustomTokenType;
export type CoreTokenType = 'user' | 'asset' | 'vendor' | 'org' | 'derivation' | 'wrapping' | 'encryption' | 'session' | 'role' | 'delegation' | 'api' | 'location' | 'privileged' | 'datatransfer' | 'pointop' | 'systemop' | 'recovery' | 'audit' | 'fluxraccess' | 'fluxrpipeline' | 'fluxrprefetch' | 'fluxrtransform' | 'fluxrgovernance' | 'fluxradapter' | 'fluxrplugin' | 'fluxrmarket' | 'fluxranalytics' | 'fluxrstream' | 'fluxrbatch' | 'fluxrrealtime' | 'fluxrcache' | 'fluxrsearch' | 'fluxrml' | 'fluxrblockchain' | 'pointtransfer' | 'transaction' | 'cashback' | 'payment' | 'withdrawal' | 'cashtransfer' | 'cashrefund' | 'cardpayment' | 'directdebit' | 'mobilepayment' | 'intltransfer' | 'cryptotransfer' | 'cryptowithdrawal' | 'topup' | 'loanpayment' | 'loandisbursement' | 'rewardpayout' | 'invoicepayment' | 'taxpayment' | 'savingsdeposit' | 'savingswithdrawal' | 'payroll' | 'billpayment' | 'master';
export type CustomTokenType = string & { __tokenType?: 'CustomTokenType' };