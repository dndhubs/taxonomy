/**
 * Union type representing SemanticNodeKindTaxonomy in the DOMSpec ecosystem.
 * Defines semantic node kinds for high-level structures in DNDHUBS platforms, enabling abstraction over granular nodes for policies, adapters, storage, AI/ML, databases, and executions in systems like Trakfox and HealthOrb. Aligns with semantic web standards (e.g., RDF/OWL), ABAC policy models, GraphQL schema designs, and ML pipeline frameworks for consistent node semantics across configurations, integrations, and workflows.
 *
 */
export type SemanticNodeKindTaxonomy = 'Subject' | 'Action' | 'Resource' | 'Reward' | 'Statement' | 'Rule' | 'Policy' | 'Voice' | 'Multimodal' | 'WebAPI' | 'WebRTC' | 'WebAuthn' | 'Notification' | 'WebSocket' | 'WebGPU' | 'MediaCapture' | 'WebWorker' | 'Memory' | 'Storage' | 'Cache' | 'AIModel' | 'MLPipeline' | 'DataTransform' | 'SQL' | 'NoSQL' | 'Graph' | 'TimeSeries' | 'Query' | 'Mutation' | 'Subscription' | 'Transaction';

/** Core StARR nodes for policy structures */
export type StarrNodeTaxonomy = 'Subject' | 'Action' | 'Resource' | 'Reward' | 'Statement' | 'Rule' | 'Policy';

/** Adapter-specific nodes for web integrations */
export type AdapterSpecificTaxonomy = 'Voice' | 'Multimodal' | 'WebAPI' | 'WebRTC' | 'WebAuthn' | 'Notification' | 'WebSocket' | 'WebGPU' | 'MediaCapture' | 'WebWorker';

/** Storage nodes for data persistence */
export type StorageNodeTaxonomy = 'Memory' | 'Storage' | 'Cache';

/** AI/ML nodes for intelligent processing */
export type AiMlNodeTaxonomy = 'AIModel' | 'MLPipeline' | 'DataTransform';

/** Database nodes for data management */
export type DatabaseNodeTaxonomy = 'SQL' | 'NoSQL' | 'Graph' | 'TimeSeries';

/** Execution nodes for operations */
export type ExecutionNodeTaxonomy = 'Query' | 'Mutation' | 'Subscription' | 'Transaction';

export type SemanticNodeKind = 
  | StarrNodeTaxonomy
  | AdapterSpecificTaxonomy
  | StorageNodeTaxonomy
  | AiMlNodeTaxonomy
  | DatabaseNodeTaxonomy
  | ExecutionNodeTaxonomy;