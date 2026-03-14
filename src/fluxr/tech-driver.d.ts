/**
 * Union type representing FluxrTechDriverTaxonomy in the DOMSpec ecosystem.
 * Defines specific driver implementations for technologies in the Fluxr system, categorized by functionality. Aligns with standards like ISO/IEC 2382 (Information Technology Vocabulary), NIST SP 800-145 (Cloud Computing), RFC 6455 (WebSocket), and SQL standards (ISO/IEC 9075). Supports extensibility for custom drivers in FluxrKey params, integrated with Trakfox e-commerce for data handling, HealthOrb DHIS2 for analytics drivers, and DNDHUBS marketplace for secure, scalable operations.
 *
 * Defines browser-based API drivers for client-side functionality in DNDHUBS platforms, aligning with W3C standards and modern web technologies.
 * Used for managing browser storage, communication, and hardware interactions in Trakfox and HealthOrb applications.
 *
 */
export type FluxrTechDriverTaxonomy = CoreTechDriver | CustomTechDriver;
export type CustomTechDriver = string & { __customtechdriver?: 'CustomTechDriver' };
export type CoreTechDriver =
  // WebapiDriverTaxonomy — ADR-11: 'webrtc' removed (now FluxrProtocolTaxonomy entry)
  | 'localstorage' | 'sessionstorage' | 'indexeddb' | 'cookies' | 'cacheapi'
 // WebRtcDriverTaxonomy — ADR-11: drivers for protocol='webrtc' only
  | 'webrtc' | 'webrtc-media'
  // PeripheralDriverTaxonomy
  | 'webhid' | 'webserial' | 'webusb' | 'webnfc' | 'webmidi'
  // ShareDriverTaxonomy
  | 'webshare' | 'wifi' | 'bluetooth' | 'infrared'
  // ComponentsDriverTaxonomy
  | 'webcomponents'
  // BrowserDriver
  | 'chrome' | 'firefox' | 'safari' | 'edge' | 'opera'
  // GPUDriverTaxonomy
  | 'webgpu' | 'webgl' | 'webxr' | 'vulkan' | 'opengl' | 'directx' | 'metal' | 'cuda' | 'rocm' | 'oneapi' | 'opencl'
  // MemoryDriver
  | 'js' | 'nodejs' | 'dram' | 'nvdimm' | 'sram' | 'shared' | 'persistent' | 'memflux'
  // CacheDriver
  | 'cachr' | 'redis' | 'memcached' | 'elasticache'
  // FilesystemDriver
  | 'ffs' | 'localfs' | 'nfs' | 'smb' | 'webdav' | 'sftp' | 'ftp' | 'fuse' | 'hdfs' | 'glusterfs' | 'efs' | 'filestore'
  // DiskDriver
  | 'fdisk' | 'hdd' | 'ssd' | 'nvme' | 'sata' | 'optane' | 'flash' | 'rom' | 'hyperdisk' | 'persistentdisk' | 'azuredisk'
  // ObjectStorageDriver
  | 's3' | 'gcs' | 'azureblob' | 'oss' | 'swift' | 'minio' | 'wasabi' | 'backblaze' | 'firebase' | 'r2' | 'objectstorage' | 'localobject'
  // SQLDriver
  | 'supabase' | 'mysql' | 'postgresql' | 'sqlite' | 'sqlserver' | 'oracle' | 'mariadb' | 'cockroachdb' | 'db2' | 'saphana' | 'redshift' | 'bigquery' | 'h2' | 'firebird' | 'sybase' | 'presto' | 'trino'
  // NoSQLDriver
  | 'mongodb' | 'vercelkv' | 'couchdb' | 'couchbase' | 'arangodbnosql' | 'dynamodb' | 'cosmosdb' | 'cassandra' | 'hbase' | 'riak' | 'ravendb' | 'documentdb' | 'keyvalue' | 'widecolumn' | 'keyspaces'
  // GraphDriver
  | 'neo4j' | 'gremlin' | 'dgraph' | 'tigergraph' | 'janusgraph' | 'arangodbgraph' | 'orientdb'
  // TimeseriesDriver
  | 'influxdb' | 'timescaledb' | 'questdb' | 'druid' | 'prometheus' | 'victoriametrics'
  // WarehouseDriver
  | 'oracledw' | 'apachedruid' | 'amazons3' | 'googlecloudstorage' | 'spanner' | 'yugabytedb' | 'synapse'
  // MessagingDriver
  | 'rabbitmq' | 'kafka' | 'sqs' | 'azureservicebus' | 'nats' | 'mqtt' | 'amqp' | 'zeromq' | 'pulsar' | 'eventhubs' | 'eventgrid' | 'eventstream' | 'pubsub'
  // SearchDriver
  | 'elasticsearch' | 'opensearch' | 'solr' | 'algolia' | 'typesense' | 'meilisearch' | 'sphinx' | 'lucene'
  // MonitoringDriver
  | 'grafana' | 'datadog' | 'newrelic' | 'sentry' | 'splunk' | 'elk' | 'appdynamics' | 'elasticapm' | 'instana'
  // NotificationDriver
  | 'email' | 'sms' | 'webhook' | 'push' | 'chat' | 'ussd'
  // ContainerDriver
  | 'docker' | 'kubernetes' | 'ecs' | 'fargate' | 'cloudrun' | 'aci' | 'openshift' | 'containerregistry'
  // AuthDriver
  | 'oauth' | 'oauth2' | 'saml' | 'ldap' | 'jwt' | 'apikey' | 'basic' | 'bearer' | 'cognito' | 'webauthn' | 'webotp'
  // CryptoWalletDriver
  | 'metamask' | 'coinbase' | 'trustwallet' | 'walletconnect' | 'ledger' | 'trezor' | 'phantom' | 'rainbow'
  // EmbeddingDriver
  | 'openaiembedding' | 'huggingfaceembedding' | 'cohereembedding' | 'mistralembedding'
  // SpeechDriver
  | 'webspeech' | 'googlecloudspeech' | 'awslex' | 'azurespeech' | 'vosk' | 'whisper'
  // VisionDriver
  | 'openaivision' | 'googlevision' | 'clarifai' | 'azurevision' | 'tesseractocr' | 'opencv'
  // GenerativeAIDriver
  | 'chatgpt' | 'claude' | 'gemini' | 'palm2' | 'llama' | 'mistral' | 'falcon' | 'cohere' | 'bloom' | 'stablediffusion' | 'dalle' | 'midjourney' | 'davinci' | 'grok' | 'alpaca' | 'ai21' | 'opt' | 'ernie' | 'xlnet' | 'yalm' | 't5' | 'ml'
  // PaymentDriver
  | 'mobilepayment' | 'banktransfer' | 'creditcard' | 'debitcard' | 'digitalwallet' | 'p2p' | 'contactless' | 'cryptocurrency' | 'bnpl' | 'qrcode' | 'realtime' | 'echeck' | 'audiopayment' | 'smspayment' | 'cloudpayment'
  // BillingDriverTaxonomy
  | 'invoicing' | 'recurringbilling' | 'meteredbilling' | 'usagebasedbilling' | 'onetimebilling'
  // SubscriptionDriverTaxonomy
  | 'subscriptionscheduler' | 'renewalhandler' | 'trialmanager'
  // MediaDriverTaxonomy
  | 'ffmpeg' | 'imagemagick' | 'sharp' | 'libvips' | 'pdfium' | 'tesseract'
  // Browser APIs (as drivers)
  | 'webaudio' | 'webcodecs' | 'mediacapture'
  // WASM
  | 'wasm-ffmpeg' | 'wasm-imaging'
  // Cloud/managed
  | 'cloud-media' | 'cdn-transform' | 'edge-media'
  // WorkerDriverTaxonomy
  | 'webworker' | 'sharedworker' | 'serviceworker' | 'worklet' | 'workerthreads' | 'piscina' | 'celeryworker' | 'bullworker' | 'sidekiqworker' | 'resqueworker' | 'gpuworker' | 'ffmpegworker' | 'mlworker'
  // GitDriverTaxonomy
  | 'gitcli' | 'github' | 'gitlab' | 'bitbucket' | 'gitea' | 'gogs' | 'azurerepos'
  // CIDriverTaxonomy
  | 'jenkins' | 'githubactions' | 'gitlabci' | 'circleci' | 'travisci' | 'azurepipelines' | 'bitbucketpipelines' | 'buildkite'
  // LoggingDriverTaxonomy
  | 'loggr' | 'log4j' | 'logback' | 'winston' | 'pino' | 'bunyan' | 'serilog' | 'fluentd' | 'filebeat'
  // ApiDriverTaxonomy
  | 'rest' | 'openapi' | 'graphql' | 'grpc' | 'http' | 'webtransport'
  // WebsocketDriverTaxonomy
  | 'socketio' | 'primus' | 'faye' | 'signalr' | 'websocket'
  // WebhookDriverTaxonomy
  | 'zapierhook' | 'customhook' | 'stripehook' | 'githubhook'
  // StreamingDriverTaxonomy
  | 'hls' | 'dash' | 'rtmp' | 'srt' | 'webtransport'
  // NetworkInfraDriverTaxonomy
  | 'tcp' | 'udp' | 'vpn' | 'proxy' | 'loadbalancer'
  // CommDriverTaxonomy
  | 'voice' | 'chat' | 'phone' | 'video' | 'audio'
  // AnalyticsDriverTaxonomy
  | 'dataspai' | 'googleanalytics' | 'mixpanel' | 'amplitude' | 'matomo' | 'snowplow' | 'chartbeat' | 'plausible'
  // DataProcessingDriverTaxonomy
  | 'spark' | 'flink' | 'beam' | 'hadoop' | 'airflow' | 'luigi' | 'prefect'
  // ServerlessDriverTaxonomy
  | 'awslambda' | 'azurefunctions' | 'googlecloudfunctions' | 'vercelfunctions' | 'netlifyfunctions' | 'cloudflareworkers' | 'openfaas'
  // WebServerDriverTaxonomy
  | 'nginx' | 'apache' | 'caddy' | 'iis' | 'lighttpd'
  // WebAssemblyDriverTaxonomy
  | 'wasmtime' | 'wasi' | 'assemblyscript' | 'blazor' | 'emscripten' | 'wasmer'
  // IoTDriverTaxonomy
  | 'coap' | 'zigbee' | 'zwave' | 'lwm2m' | 'modbus' | 'opcua' | 'iotedge' | 'iotcentral' | 'iotoperations'
  // BlockchainDriverTaxonomy
  | 'ethereum' | 'solana' | 'hyperledger' | 'polkadot' | 'cosmos' | 'bitcoin' | 'avalanche'
  // ConfigDriverTaxonomy
  | 'dotenv' | 'consul' | 'etcd' | 'zookeeper' | 'springconfig' | 'hashicorpvault'
  // WorkflowDriverTaxonomy
  | 'flowr' | 'arazzo' | 'temporal' | 'cadence' | 'n8n' | 'camunda' | 'argo' | 'stepfunctions'
  // VectorDriverTaxonomy
  | 'pinecone' | 'milvus' | 'weaviate' | 'faiss'
  // ScriptDriverTaxonomy
  | 'typescript' | 'nodenpm' | 'nodepnpm' | 'nodeyarn' | 'pythonpip' | 'pythonconda' | 'javamaven' | 'javagradle' | 'phpcomposer' | 'gomod' | 'rubygems' | 'dotnetnuget' | 'rustcargo' | 'perlcpan' | 'swiftspm' | 'dartpub' | 'elixirhex' | 'haskellcabal' | 'scalassbt' | 'clojurelein' | 'deno' | 'bun';

/* -- Webapi drivers (web APIs) -- */
/** All redistributed tokens combined (useful for validation) */
export type CoreFluxrTechDriverCategory =
  | BrowserDriverTaxonomy
  | GraphicsDriverTaxonomy
  | PeripheralDriverTaxonomy
  | MediaDriverTaxonomy
  | WorkerDriverTaxonomy
  | AuthDriverTaxonomyExtra
  | ShareDriverTaxonomy
  | ComponentsDriverTaxonomy
  | NetworkDriverTaxonomyExtra
  | ServiceDriverTaxonomyExtra
  | NotificationDriverTaxonomyExtra;
  
export type WebapiDriverTaxonomy = 'localstorage' | 'sessionstorage' | 'indexeddb' | 'cookies' | 'cacheapi';
export type WebRtcDriverTaxonomy =
  | 'webrtc'       // data channels (SCTP over DTLS)
  | 'webrtc-media'; // media tracks (audio/video)
export type PeripheralDriverTaxonomy = 'webhid' | 'webserial' | 'webusb' | 'webnfc' | 'webmidi';
export type ShareDriverTaxonomy = 'webshare' | 'wifi' | 'bluetooth' | 'infrared';
export type ComponentsDriverTaxonomy = 'webcomponents';

export type BrowserDriver = 'chrome' | 'firefox' | 'safari' | 'edge' | 'opera';
/* -- Graphics / GPU / hardware-oriented drivers -- */
export type GPUDriverTaxonomy =
  // Browser / web APIs
  | 'webgpu' | 'webgl' | 'webxr' 
  // Graphics & compute APIs
  | 'vulkan' | 'opengl' | 'directx' | 'metal' 
  // Vendor compute runtimes
  | 'cuda'    // NVIDIA CUDA runtime
  | 'rocm'    // AMD ROCm runtime
  | 'oneapi'  // Intel oneAPI
  | 'opencl'
  ;

/* -- Memory / in-process drivers -- */
export type MemoryDriver = 'js' | 'nodejs' | 'dram' | 'nvdimm' | 'sram' | 'shared' | 'persistent' | 'memflux';

/* -- Cache drivers (networked & local) -- */
export type CacheDriver =
  | 'cachr'            // Internal higher-order caching
  | 'nodecache'        // Node.js in-memory cache
  | 'redis'            // Redis in-memory store
  | 'memcached'        // Distributed memory caching
  | 'elasticache'      // AWS managed cache service
  | 'workercache'      // Service Worker Cache API
  | 'cachestorage'     // Cache API implementation
  | 'dynamodb'         // AWS DynamoDB as cache
  | 'hazelcast'        // Distributed in-memory (Java)
  | 'ehcache'          // Java-based caching
  | 'apacheignite'     // Distributed in-memory grid
  | 'coherence'        // Oracle distributed cache
  | 'varnish';         // HTTP reverse proxy cache


/* -- Filesystem drivers -- */
export type FilesystemDriver = 'ffs' | 'localfs' | 'nfs' | 'smb' | 'webdav' | 'sftp' | 'ftp' | 'fuse' | 'hdfs' | 'glusterfs' | 'efs' | 'filestore';

/* -- Disk drivers -- */
export type DiskDriver = 'fdisk' | 'hdd' | 'ssd' | 'nvme' | 'sata' | 'optane' | 'flash' | 'rom' | 'hyperdisk' | 'persistentdisk' | 'azuredisk';

/* -- Object storage drivers -- */
export type ObjectStorageDriver = 's3' | 'gcs' | 'azureblob' | 'oss' | 'swift' | 'minio' | 'wasabi' | 'backblaze' | 'firebase' | 'r2' | 'objectstorage' | 'localobject';

/* -- SQL / relational drivers (providers) -- */
export type SQLDriver = 'supabase' | 'mysql' | 'postgresql' | 'sqlite' | 'sqlserver' | 'oracle' | 'mariadb' | 'cockroachdb' | 'db2' | 'saphana' | 'redshift' | 'bigquery' | 'h2' | 'firebird' | 'sybase' | 'presto' | 'trino';

/* -- NoSQL drivers -- */
export type NoSQLDriver = 'mongodb' | 'vercelkv' | 'couchdb' | 'couchbase' | 'arangodbnosql' | 'dynamodb' | 'cosmosdb' | 'cassandra' | 'hbase' | 'riak' | 'ravendb' | 'documentdb' | 'keyvalue' | 'widecolumn' | 'firebase' | 'keyspaces';

/* -- Graph / timeseries / warehouse -- */
export type GraphDriver = 'neo4j' | 'gremlin' | 'dgraph' | 'tigergraph' | 'janusgraph' | 'arangodbgraph' | 'orientdb';
export type TimeseriesDriver = 'influxdb' | 'timescaledb' | 'questdb' | 'druid' | 'prometheus' | 'victoriametrics';
export type WarehouseDriver = 'oracledw' | 'apachedruid' | 'amazons3' | 'googlecloudstorage' | 'spanner' | 'yugabytedb' | 'synapse';

/* -- Messaging / MQ / event -- */
export type MessagingDriver = 'rabbitmq' | 'kafka' | 'sqs' | 'azureservicebus' | 'nats' | 'mqtt' | 'amqp' | 'zeromq' | 'pulsar' | 'eventhubs' | 'eventgrid' | 'eventstream' | 'pubsub';

/* -- Search / analytics / monitoring / observability -- */
export type SearchDriver = 'elasticsearch' | 'opensearch' | 'solr' | 'algolia' | 'typesense' | 'meilisearch' | 'sphinx' | 'lucene';
export type MonitoringDriver = 'prometheus' | 'grafana' | 'datadog' | 'newrelic' | 'sentry' | 'splunk' | 'elk' | 'appdynamics' | 'elasticapm' | 'instana';

/* -- Notification / comm drivers -- */
export type NotificationDriver =
  | 'email'     // Email channel
  | 'sms'       // SMS channel
  | 'webhook'   // HTTP callback channel
  | 'push'      // Mobile push channel (FCM/APNs via config.provider)
  | 'chat'      // Messaging apps (Slack/Telegram via config.provider)
  | 'ussd';     // USSD channel

/* -- Container / orchestration drivers -- */
export type ContainerDriver = 'docker' | 'kubernetes' | 'ecs' | 'fargate' | 'cloudrun' | 'aci' | 'openshift' | 'containerregistry';

/* -- Auth / security / crypto / wallets -- */
export type AuthDriver = 'oauth' | 'oauth2' | 'saml' | 'ldap' | 'jwt' | 'apikey' | 'basic' | 'bearer' | 'cognito' | 'webauthn' | 'webotp';

export type CryptoWalletDriver = 'metamask' | 'coinbase' | 'trustwallet' | 'walletconnect' | 'ledger' | 'trezor' | 'phantom' | 'rainbow';

export type EmbeddingDriver = 'openaiembedding' | 'huggingfaceembedding' | 'cohereembedding' | 'mistralembedding';
export type SpeechDriver = 'webspeech' | 'googlecloudspeech' | 'awslex' | 'azurespeech' | 'vosk' | 'whisper';
export type VisionDriver = 'openaivision' | 'googlevision' | 'clarifai' | 'azurevision' | 'tesseractocr' | 'opencv';
/* -- AI drivers (models / inference providers) -- */
export type GenerativeAIDriver = 'chatgpt' | 'claude' | 'gemini' | 'palm2' | 'llama' | 'mistral' | 'falcon' | 'cohere' | 'bloom' | 'stablediffusion' | 'dalle' | 'midjourney' | 'davinci' | 'grok' | 'alpaca' | 'ai21' | 'opt' | 'ernie' | 'xlnet' | 'yalm' | 't5' | 'ml';

/* -- Payment method taxonomy (not provider-specific) -- */
export type PaymentDriver = 'mobilepayment' | 'banktransfer' | 'creditcard' | 'debitcard' | 'digitalwallet' | 'p2p' | 'contactless' | 'cryptocurrency' | 'bnpl' | 'qrcode' | 'realtime' | 'echeck' | 'audiopayment' | 'smspayment' | 'cloudpayment';
export type BillingDriverTaxonomy = 'invoicing' | 'recurringbilling' | 'meteredbilling' | 'usagebasedbilling' | 'onetimebilling';
export type SubscriptionDriverTaxonomy = 'subscriptionscheduler' | 'renewalhandler' | 'trialmanager';

export type MediaDriverTaxonomy =
  // Native/server-side
  | 'ffmpeg' | 'imagemagick' | 'sharp' | 'libvips' | 'pdfium' | 'tesseract'
  // Browser APIs (as drivers)
  | 'webaudio' | 'webcodecs' | 'mediacapture'
  // WASM
  | 'wasm-ffmpeg' | 'wasm-imaging'
  // Cloud/managed
  | 'cloud-media' | 'cdn-transform' | 'edge-media';

export type WorkerDriverTaxonomy =
  // Browser workers
  | 'webworker' | 'sharedworker' | 'serviceworker' | 'worklet' // Includes AudioWorklet, PaintWorklet
 // Node.js and server-side workers
  | 'workerthreads'     // Node.js built-in
  | 'piscina'           // Thread pool for Node.js
  // Queue-based workers
  | 'celeryworker' | 'bullworker' | 'sidekiqworker' | 'resqueworker'
  // Specialized task workers
  | 'gpuworker' | 'ffmpegworker' | 'mlworker';         // For AI/ML workloads

export type GitDriverTaxonomy = 'gitcli' | 'github' | 'gitlab' | 'bitbucket' | 'gitea' | 'gogs' | 'azurerepos';
export type CIDriverTaxonomy = 'jenkins' | 'githubactions' | 'gitlabci' | 'circleci' | 'travisci' | 'azurepipelines' | 'bitbucketpipelines' | 'buildkite';


export type LoggingDriverTaxonomy = 'loggr' | 'log4j' | 'logback' | 'winston' | 'pino' | 'bunyan' | 'serilog' | 'fluentd' | 'filebeat';

export type ApiDriverTaxonomy =
  // Protocol-Based Drivers (Primary)
  | 'http'          // Generic HTTP - version determined by config
  | 'graphql'       // GraphQL over HTTP (mutation/query/subscription)
  | 'grpc'          // gRPC (HTTP/2 + Protobuf, RFC 8446)
  | 'webtransport'  // WebTransport (HTTP/3 + QUIC, RFC 9000)
  // Schema-Driven Abstractions (Secondary)
  | 'openapi'       // OpenAPI 3.x spec-driven REST
  | 'rest';         // REST architectural style (may use http driver)

export type WebsocketDriverTaxonomy = 'socketio' | 'ws' | 'primus' | 'faye' | 'signalr' | 'websocket';
export type WebhookDriverTaxonomy = 'zapierhook' | 'customhook' | 'stripehook' | 'githubhook';
export type StreamingDriverTaxonomy = 'hls' | 'dash' | 'webrtc' | 'rtmp' | 'srt' | 'webtransport';

export type NetworkInfraDriverTaxonomy = 'tcp' | 'udp' | 'vpn' | 'proxy' | 'loadbalancer';
export type CommDriverTaxonomy = 'voice' | 'chat' | 'phone' | 'video' | 'audio';
export type AnalyticsDriverTaxonomy = 'dataspai' | 'googleanalytics' | 'mixpanel' | 'amplitude' | 'matomo' | 'snowplow' | 'chartbeat' | 'plausible';
export type DataProcessingDriverTaxonomy = 'spark' | 'flink' | 'beam' | 'hadoop' | 'airflow' | 'luigi' | 'prefect';
export type ServerlessDriverTaxonomy = 'awslambda' | 'azurefunctions' | 'googlecloudfunctions' | 'vercelfunctions' | 'netlifyfunctions' | 'cloudflareworkers' | 'openfaas';
export type WebServerDriverTaxonomy = 'nginx' | 'apache' | 'caddy' | 'iis' | 'lighttpd';
export type WebAssemblyDriverTaxonomy = 'wasmtime' | 'wasi' | 'assemblyscript' | 'blazor' | 'emscripten' | 'wasmer';
export type IoTDriverTaxonomy = 'mqtt' | 'coap' | 'zigbee' | 'zwave' | 'lwm2m' | 'modbus' | 'opcua' | 'iotedge' | 'iotcentral' | 'iotoperations';
export type BlockchainDriverTaxonomy = 'ethereum' | 'solana' | 'hyperledger' | 'polkadot' | 'cosmos' | 'bitcoin' | 'avalanche';
export type ConfigDriverTaxonomy = 'dotenv' | 'consul' | 'etcd' | 'zookeeper' | 'springconfig' | 'hashicorpvault';
export type WorkflowDriverTaxonomy = 'flowr' | 'arazzo' | 'airflow' | 'temporal' | 'cadence' | 'n8n' | 'camunda' | 'argo' | 'stepfunctions';
export type VectorDriverTaxonomy = 'pinecone' | 'milvus' | 'weaviate' | 'faiss';
export type ScriptDriverTaxonomy =
  | 'typescript'
  | 'nodenpm'
  | 'nodepnpm'
  | 'nodecontainer'
  | 'nodeyarn'
  | 'pythonpip'
  | 'pythonconda'
  | 'javamaven'
  | 'javagradle'
  | 'phpcomposer'
  | 'gomod'
  | 'rubygems'
  | 'dotnetnuget'
  | 'rustcargo'
  | 'perlcpan'
  | 'swiftspm'
  | 'dartpub'
  | 'elixirhex'
  | 'haskellcabal'
  | 'scalassbt'
  | 'clojurelein'
  | 'deno'
  | 'bun';
