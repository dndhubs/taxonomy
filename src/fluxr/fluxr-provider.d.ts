/**
 * Union type representing FluxrProviderTaxonomy in the DOMSpec ecosystem.
 * Defines provider categories for various services and platforms in the Fluxr system, covering internal environments, cloud hosting, data management, and specialized services. Aligns with standards like NIST SP 800-145 (Cloud Computing Definitions), ISO/IEC 27017 (Cloud Security), ISO/IEC 2382 (Information Technology Vocabulary), and PCI DSS for payment providers. Supports extensibility for custom providers in FluxrKey params, integrated with Trakfox e-commerce for hosting and payments, HealthOrb DHIS2 for data and analytics providers, and DNDHUBS marketplace for secure, scalable deployments.
 *
 */
export type FluxrProviderTaxonomy = CoreFluxrProviderTaxonomy | CustomFluxrProvider;
export type CoreFluxrProviderTaxonomy = 'internal' | 'localhost' | 'selfhosted' | 'dataorb' | 'aws' | 'azure' | 'gcp' | 'alibaba' | 'digitalocean' | 'linode' | 'heroku' | 'vercel' | 'netlify' | 'tencent' | 'oracle' | 'snowflake' | 'databricks' | 'cloudflare' | 'akamai' | 'redis' | 'mongodb' | 'datastax' | 'spanner' | 'cassandra' | 'teradata' | 'vertica' | 'exasol' | 'clickhouse' | 'firebolt' | 'greenplum' | 'hive' | 'ibmdb2' | 'mssql' | 'apachedruid' | 'yugabytedb' | 'trino' | 'github' | 'gitlab' | 'bitbucket' | 'sendgrid' | 'mailgun' | 'amazonses' | 'postmark' | 'sparkpost' | 'mandrill' | 'mailjet' | 'gmail' | 'outlook' | 'firebase' | 'twilio' | 'dhis2' | 'stripe' | 'paypal' | 'square' | 'braintree' | 'adyen' | 'razorpay' | 'auth0' | 'okta' | 'openai' | 'anthropic' | 'google' | 'mistralai' | 'cohere' | 'huggingface' | 'stabilityai' | 'wordpress' | 'shopify' | 'salesforce' | 'marketo' | 'hubspot' | 'mailchimp' | 'datadog' | 'newrelic' | 'sentry' | 'grafana' | 'prometheus' | 'splunk' | 'elasticsearch' | 'algolia' | 'typesense' | 'meilisearch' | 'solr' | 'fastly' | 'bunny' | 'memcached' | 'hazelcast';
export type CustomFluxrProvider = string & { __fluxrprovider?: 'CustomFluxrProvider' };

/** Main providers */
export type MainProviderTaxonomy = 'internal' | 'localhost' | 'selfhosted' | 'dataorb';

/** Cloud providers */
export type CloudProviderTaxonomy = 'aws' | 'azure' | 'gcp' | 'alibaba' | 'digitalocean' | 'linode' | 'heroku' | 'vercel' | 'netlify' | 'tencent' | 'oracle' | 'snowflake' | 'databricks' | 'cloudflare' | 'akamai' | 'redis';

/** Data providers */
export type DataProviderTaxonomy = 'mongodb' | 'datastax' | 'spanner' | 'cassandra';

/** Warehouse providers */
export type WarehouseProviderTaxonomy = 'teradata' | 'vertica' | 'exasol' | 'clickhouse' | 'firebolt' | 'greenplum' | 'hive' | 'ibmdb2' | 'mssql' | 'apachedruid' | 'yugabytedb' | 'trino';

/** Version control providers */
export type VersionControlProviderTaxonomy = 'github' | 'gitlab' | 'bitbucket';

/** Email providers */
export type EmailProviderTaxonomy = 'sendgrid' | 'mailgun' | 'amazonses' | 'postmark' | 'sparkpost' | 'mandrill' | 'mailjet' | 'gmail' | 'outlook';

/** Service providers */
export type ServiceProviderTaxonomy = 'firebase' | 'twilio' | 'dhis2' | 'stripe' | 'paypal' | 'square' | 'braintree' | 'adyen' | 'razorpay';

/** Auth providers */
export type AuthProviderTaxonomy = 'mintlock' | 'auth0' | 'okta';

/** AI providers */
export type AIProviderTaxonomy = 'openai' | 'anthropic' | 'google' | 'xai' | 'mistralai' | 'cohere' | 'huggingface' | 'stabilityai' | 'custom' | 'synthia';

/** Marketing providers */
export type MarketingProviderTaxonomy = 'wordpress' | 'shopify' | 'salesforce' | 'marketo' | 'hubspot' | 'mailchimp';

/** Monitoring providers */
export type MonitoringProviderTaxonomy = 'datadog' | 'newrelic' | 'sentry' | 'grafana' | 'prometheus' | 'splunk';

/** Search providers */
export type SearchProviderTaxonomy = 'elasticsearch' | 'algolia' | 'typesense' | 'meilisearch' | 'solr';

/** CDN providers */
export type CDNProviderTaxonomy = 'akamai' | 'fastly' | 'bunny';

/** Cache providers */
export type CacheProviderTaxonomy = 'redis' | 'memcached' | 'hazelcast';

export type CoreFluxrProviderKind = 
  | MainProviderTaxonomy
  | CloudProviderTaxonomy
  | DataProviderTaxonomy
  | WarehouseProviderTaxonomy
  | VersionControlProviderTaxonomy
  | EmailProviderTaxonomy
  | ServiceProviderTaxonomy
  | AuthProviderTaxonomy
  | AIProviderTaxonomy
  | MarketingProviderTaxonomy
  | MonitoringProviderTaxonomy
  | SearchProviderTaxonomy
  | CDNProviderTaxonomy
  | CacheProviderTaxonomy;