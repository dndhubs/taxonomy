/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/node/granular-node-kind-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/GranularNodeKindTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20GranularNodeKindTaxonomy
 * Union type representing GranularNodeKindTaxonomy in the DOMSpec ecosystem.
 * Defines kinds of granular nodes for building expressions, statements, and policies in DNDHUBS platforms, facilitating AST-like structures for configurations, access control, and data transformations in systems like Trakfox and HealthOrb. Aligns with ECMAScript AST standards (e.g., Babel/ESTree), GraphQL specifications, ABAC models, and ML pipelines for consistent node classification across APIs, workflows, and integrations.
 *
 * - 'identifier': Represents a variable, property, or symbol name in expressions.
 *   Classifications: AST node (Identifier); ECMAScript standard (ES2025).
 *   Identifiers: lowercase: 'identifier', camelCase: 'identifierKind', snake_case: 'identifier_kind', ALL_CAP: 'IDENTIFIER', cache key: 'kind:identifier:nodeId'.
 *   Model Identifier Format: 'identifier-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'variable' or 'symbol'; used in referencing fields in HealthOrb DHIS2 queries or Trakfox form bindings.
 *   @example
 *   const node = { kind: 'identifier', name: 'userId' };
 *
 * - 'literal': Denotes a constant value such as strings, numbers, or booleans.
 *   Classifications: AST node (Literal); ECMAScript primitive types.
 *   Identifiers: lowercase: 'literal', camelCase: 'literalKind', snake_case: 'literal_kind', ALL_CAP: 'LITERAL', cache key: 'kind:literal:nodeId'.
 *   Model Identifier Format: 'literal-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related terms like 'constant' or 'value'; applied in static data assignments in DnDHubs configurations.
 *   @example
 *   const node = { kind: 'literal', value: 'active' };
 *
 * - 'arrayExpression': Constructs an array of expressions or values.
 *   Classifications: AST node (ArrayExpression); ECMAScript array literals.
 *   Identifiers: lowercase: 'arrayexpression', camelCase: 'arrayExpressionKind', snake_case: 'array_expression_kind', ALL_CAP: 'ARRAYEXPRESSION', cache key: 'kind:arrayExpression:nodeId'.
 *   Model Identifier Format: 'array-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'list' or 'collection'; used for multi-value fields in Trakfox reward arrays.
 *   @example
 *   const node = { kind: 'arrayExpression', elements: [{ kind: 'literal', value: 1 }] };
 *
 * - 'objectExpression': Builds an object with key-value pairs of expressions.
 *   Classifications: AST node (ObjectExpression); ECMAScript object literals.
 *   Identifiers: lowercase: 'objectexpression', camelCase: 'objectExpressionKind', snake_case: 'object_expression_kind', ALL_CAP: 'OBJECTEXPRESSION', cache key: 'kind:objectExpression:nodeId'.
 *   Model Identifier Format: 'object-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related terms like 'map' or 'record'; employed in JSON-like configs in HealthOrb integrations.
 *   @example
 *   const node = { kind: 'objectExpression', properties: [{ key: 'id', value: { kind: 'literal', value: 123 } }] };
 *
 * - 'binaryExpression': Performs binary operations like addition or comparison.
 *   Classifications: AST node (BinaryExpression); ECMAScript operators.
 *   Identifiers: lowercase: 'binaryexpression', camelCase: 'binaryExpressionKind', snake_case: 'binary_expression_kind', ALL_CAP: 'BINARYEXPRESSION', cache key: 'kind:binaryExpression:nodeId'.
 *   Model Identifier Format: 'binary-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'operator' or 'arithmetic'; used in calculations within Trakfox analytics.
 *   @example
 *   const node = { kind: 'binaryExpression', operator: '+', left: { kind: 'literal', value: 1 }, right: { kind: 'literal', value: 2 } };
 *
 * - 'fieldExpression': Accesses fields or properties (backward compatible alias for binary field ops).
 *   Classifications: Evolved FieldNode; custom DOMSpec extension.
 *   Identifiers: lowercase: 'fieldexpression', camelCase: 'fieldExpressionKind', snake_case: 'field_expression_kind', ALL_CAP: 'FIELDEXPRESSION', cache key: 'kind:fieldExpression:nodeId'.
 *   Model Identifier Format: 'field-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'access' or 'dot'; scenarios include data traversal in DnDHubs resources.
 *   @example
 *   const node = { kind: 'fieldExpression', object: { kind: 'identifier', name: 'user' }, property: 'name' };
 *
 * - 'logicalExpression': Handles logical operations like AND or OR.
 *   Classifications: AST node (LogicalExpression); ECMAScript logical operators.
 *   Identifiers: lowercase: 'logicalexpression', camelCase: 'logicalExpressionKind', snake_case: 'logical_expression_kind', ALL_CAP: 'LOGICALEXPRESSION', cache key: 'kind:logicalExpression:nodeId'.
 *   Model Identifier Format: 'logical-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'boolean op'; applied in conditional logic in HealthOrb workflows.
 *   @example
 *   const node = { kind: 'logicalExpression', operator: '&&', left: true, right: false };
 *
 * - 'compoundExpression': Combines multiple expressions (backward compatible alias).
 *   Classifications: Evolved CompoundNode; custom DOMSpec extension.
 *   Identifiers: lowercase: 'compoundexpression', camelCase: 'compoundExpressionKind', snake_case: 'compound_expression_kind', ALL_CAP: 'COMPOUNDEXPRESSION', cache key: 'kind:compoundExpression:nodeId'.
 *   Model Identifier Format: 'compound-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'group' or 'block'; used in complex queries in Trakfox.
 *   @example
 *   const node = { kind: 'compoundExpression', expressions: [{ kind: 'literal', value: 1 }] };
 *
 * - 'documentExpression': Manipulates document structures like in databases.
 *   Classifications: Evolved DocumentNode; aligns with MongoDB document ops.
 *   Identifiers: lowercase: 'documentexpression', camelCase: 'documentExpressionKind', snake_case: 'document_expression_kind', ALL_CAP: 'DOCUMENTEXPRESSION', cache key: 'kind:documentExpression:nodeId'.
 *   Model Identifier Format: 'document-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'doc' or 'record'; for data modeling in DnDHubs governance.
 *   @example
 *   const node = { kind: 'documentExpression', fields: { id: 1 } };
 *
 * - 'aggregateExpression': Performs aggregation operations on data sets.
 *   Classifications: Database aggregation; SQL/MongoDB standards.
 *   Identifiers: lowercase: 'aggregateexpression', camelCase: 'aggregateExpressionKind', snake_case: 'aggregate_expression_kind', ALL_CAP: 'AGGREGATEEXPRESSION', cache key: 'kind:aggregateExpression:nodeId'.
 *   Model Identifier Format: 'aggregate-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'group by' or 'sum'; used in analytics dashboards in Trakfox.
 *   @example
 *   const node = { kind: 'aggregateExpression', pipeline: [{ $match: { status: 'active' } }] };
 *
 * - 'conditionalExpression': Evaluates ternary conditions.
 *   Classifications: AST node (ConditionalExpression); ECMAScript ternary.
 *   Identifiers: lowercase: 'conditionalexpression', camelCase: 'conditionalExpressionKind', snake_case: 'conditional_expression_kind', ALL_CAP: 'CONDITIONALEXPRESSION', cache key: 'kind:conditionalExpression:nodeId'.
 *   Model Identifier Format: 'conditional-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'ternary'; for dynamic UI in HealthOrb.
 *   @example
 *   const node = { kind: 'conditionalExpression', test: true, consequent: 1, alternate: 0 };
 *
 * - 'ifStatement': Defines if-else control flow.
 *   Classifications: AST node (IfStatement); ECMAScript control flow.
 *   Identifiers: lowercase: 'ifstatement', camelCase: 'ifStatementKind', snake_case: 'if_statement_kind', ALL_CAP: 'IFSTATEMENT', cache key: 'kind:ifStatement:nodeId'.
 *   Model Identifier Format: 'if-statement-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'branch'; used in policy rules in DnDHubs.
 *   @example
 *   const node = { kind: 'ifStatement', test: { kind: 'literal', value: true }, consequent: {} };
 *
 * - 'switchStatement': Handles multi-case switching.
 *   Classifications: AST node (SwitchStatement); ECMAScript switch.
 *   Identifiers: lowercase: 'switchstatement', camelCase: 'switchStatementKind', snake_case: 'switch_statement_kind', ALL_CAP: 'SWITCHSTATEMENT', cache key: 'kind:switchStatement:nodeId'.
 *   Model Identifier Format: 'switch-statement-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'case'; for routing in Trakfox workflows.
 *   @example
 *   const node = { kind: 'switchStatement', discriminant: 'type', cases: [] };
 *
 * - 'policyExpression': Defines access control policies.
 *   Classifications: Policy-specific; ABAC/RBAC standards.
 *   Identifiers: lowercase: 'policyexpression', camelCase: 'policyExpressionKind', snake_case: 'policy_expression_kind', ALL_CAP: 'POLICYEXPRESSION', cache key: 'kind:policyExpression:nodeId'.
 *   Model Identifier Format: 'policy-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'access policy'; in governance integrations in HealthOrb.
 *   @example
 *   const node = { kind: 'policyExpression', rules: [] };
 *
 * - 'ruleExpression': Specifies individual rules within policies.
 *   Classifications: Rule node; XACML alignments.
 *   Identifiers: lowercase: 'ruleexpression', camelCase: 'ruleExpressionKind', snake_case: 'rule_expression_kind', ALL_CAP: 'RULEEXPRESSION', cache key: 'kind:ruleExpression:nodeId'.
 *   Model Identifier Format: 'rule-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'condition rule'; for fine-grained access in DnDHubs.
 *   @example
 *   const node = { kind: 'ruleExpression', effect: 'allow' };
 *
 * - 'conditionExpression': Evaluates conditions in rules or policies.
 *   Classifications: Condition node; custom DOMSpec for ABAC.
 *   Identifiers: lowercase: 'conditionexpression', camelCase: 'conditionExpressionKind', snake_case: 'condition_expression_kind', ALL_CAP: 'CONDITIONEXPRESSION', cache key: 'kind:conditionExpression:nodeId'.
 *   Model Identifier Format: 'condition-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'predicate'; used in validation logic in Trakfox forms.
 *   @example
 *   const node = { kind: 'conditionExpression', test: { kind: 'binaryExpression', operator: '==' } };
 *
 * - 'fieldAccessExpression': Accesses fields in objects or documents.
 *   Classifications: Field access; dot notation in AST.
 *   Identifiers: lowercase: 'fieldaccessexpression', camelCase: 'fieldAccessExpressionKind', snake_case: 'field_access_expression_kind', ALL_CAP: 'FIELDACCESSEXPRESSION', cache key: 'kind:fieldAccessExpression:nodeId'.
 *   Model Identifier Format: 'field-access-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'property access'; for data navigation in HealthOrb.
 *   @example
 *   const node = { kind: 'fieldAccessExpression', field: 'status' };
 *
 * - 'subjectExpression': Represents the subject (e.g., user) in StARR policies.
 *   Classifications: StARR block; ABAC subject attribute.
 *   Identifiers: lowercase: 'subjectexpression', camelCase: 'subjectExpressionKind', snake_case: 'subject_expression_kind', ALL_CAP: 'SUBJECTEXPRESSION', cache key: 'kind:subjectExpression:nodeId'.
 *   Model Identifier Format: 'subject-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'actor' or 'principal'; in identity checks in DnDHubs.
 *   @example
 *   const node = { kind: 'subjectExpression', attributes: { role: 'admin' } };
 *
 * - 'actionExpression': Defines actions (e.g., read/write) in StARR.
 *   Classifications: StARR block; ABAC action attribute.
 *   Identifiers: lowercase: 'actionexpression', camelCase: 'actionExpressionKind', snake_case: 'action_expression_kind', ALL_CAP: 'ACTIONEXPRESSION', cache key: 'kind:actionExpression:nodeId'.
 *   Model Identifier Format: 'action-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'operation'; for permission grants in Trakfox.
 *   @example
 *   const node = { kind: 'actionExpression', type: 'read' };
 *
 * - 'resourceExpression': Specifies resources (e.g., data objects) in StARR.
 *   Classifications: StARR block; ABAC resource attribute.
 *   Identifiers: lowercase: 'resourceexpression', camelCase: 'resourceExpressionKind', snake_case: 'resource_expression_kind', ALL_CAP: 'RESOURCEEXPRESSION', cache key: 'kind:resourceExpression:nodeId'.
 *   Model Identifier Format: 'resource-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'object' or 'target'; in resource protection in HealthOrb.
 *   @example
 *   const node = { kind: 'resourceExpression', id: 'patientRecord' };
 *
 * - 'rewardExpression': Handles rewards in loyalty or incentive systems within StARR.
 *   Classifications: StARR block; custom for loyalty programs.
 *   Identifiers: lowercase: 'rewardexpression', camelCase: 'rewardExpressionKind', snake_case: 'reward_expression_kind', ALL_CAP: 'REWARDEXPRESSION', cache key: 'kind:rewardExpression:nodeId'.
 *   Model Identifier Format: 'reward-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'incentive'; used in Trakfox patron journey maps.
 *   @example
 *   const node = { kind: 'rewardExpression', points: 100 };
 *
 * - 'statementExpression': Combines statements in policies or flows.
 *   Classifications: StARR block; policy statement.
 *   Identifiers: lowercase: 'statementexpression', camelCase: 'statementExpressionKind', snake_case: 'statement_expression_kind', ALL_CAP: 'STATEMENTEXPRESSION', cache key: 'kind:statementExpression:nodeId'.
 *   Model Identifier Format: 'statement-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'clause'; for policy composition in DnDHubs.
 *   @example
 *   const node = { kind: 'statementExpression', effect: 'deny' };
 *
 * - 'queryExpression': Defines data queries, e.g., in GraphQL or databases.
 *   Classifications: Adapter extension; GraphQL query operation.
 *   Identifiers: lowercase: 'queryexpression', camelCase: 'queryExpressionKind', snake_case: 'query_expression_kind', ALL_CAP: 'QUERYEXPRESSION', cache key: 'kind:queryExpression:nodeId'.
 *   Model Identifier Format: 'query-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'select'; for API fetches in Trakfox integrations.
 *   @example
 *   const node = { kind: 'queryExpression', fields: ['id', 'name'] };
 *
 * - 'mutationExpression': Performs data mutations or updates.
 *   Classifications: Adapter extension; GraphQL mutation operation.
 *   Identifiers: lowercase: 'mutationexpression', camelCase: 'mutationExpressionKind', snake_case: 'mutation_expression_kind', ALL_CAP: 'MUTATIONEXPRESSION', cache key: 'kind:mutationExpression:nodeId'.
 *   Model Identifier Format: 'mutation-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'update' or 'insert'; used in data changes in HealthOrb.
 *   @example
 *   const node = { kind: 'mutationExpression', operation: 'updateUser' };
 *
 * - 'subscriptionExpression': Sets up real-time subscriptions.
 *   Classifications: Adapter extension; GraphQL subscription operation.
 *   Identifiers: lowercase: 'subscriptionexpression', camelCase: 'subscriptionExpressionKind', snake_case: 'subscription_expression_kind', ALL_CAP: 'SUBSCRIPTIONEXPRESSION', cache key: 'kind:subscriptionExpression:nodeId'.
 *   Model Identifier Format: 'subscription-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'listen' or 'stream'; for live updates in DnDHubs.
 *   @example
 *   const node = { kind: 'subscriptionExpression', event: 'userUpdated' };
 *
 * - 'transformExpression': Applies transformations to data.
 *   Classifications: Adapter extension; ETL transform step.
 *   Identifiers: lowercase: 'transformexpression', camelCase: 'transformExpressionKind', snake_case: 'transform_expression_kind', ALL_CAP: 'TRANSFORMEXPRESSION', cache key: 'kind:transformExpression:nodeId'.
 *   Model Identifier Format: 'transform-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'map' or 'convert'; in data pipelines in Trakfox.
 *   @example
 *   const node = { kind: 'transformExpression', func: 'toUpperCase' };
 *
 * - 'embeddingExpression': Generates embeddings for AI/ML models.
 *   Classifications: AI/ML extension; vector embeddings (e.g., BERT).
 *   Identifiers: lowercase: 'embeddingexpression', camelCase: 'embeddingExpressionKind', snake_case: 'embedding_expression_kind', ALL_CAP: 'EMBEDDINGEXPRESSION', cache key: 'kind:embeddingExpression:nodeId'.
 *   Model Identifier Format: 'embedding-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'vectorize'; used in semantic search in HealthOrb.
 *   @example
 *   const node = { kind: 'embeddingExpression', model: 'bert' };
 *
 * - 'classificationExpression': Performs classification tasks in ML.
 *   Classifications: AI/ML extension; supervised learning (e.g., logistic regression).
 *   Identifiers: lowercase: 'classificationexpression', camelCase: 'classificationExpressionKind', snake_case: 'classification_expression_kind', ALL_CAP: 'CLASSIFICATIONEXPRESSION', cache key: 'kind:classificationExpression:nodeId'.
 *   Model Identifier Format: 'classification-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Related to 'categorize' or 'predict'; for sentiment analysis in Trakfox feedback.
 *   @example
 *   const node = { kind: 'classificationExpression', labels: ['positive', 'negative'] };
 *
 * - 'clusteringExpression': Groups data via clustering algorithms.
 *   Classifications: AI/ML extension; unsupervised learning (e.g., K-means).
 *   Identifiers: lowercase: 'clusteringexpression', camelCase: 'clusteringExpressionKind', snake_case: 'clustering_expression_kind', ALL_CAP: 'CLUSTERINGEXPRESSION', cache key: 'kind:clusteringExpression:nodeId'.
 *   Model Identifier Format: 'clustering-expression-{nodeType}-{timestamp}'.
 *   Variations and Use Cases: Synonyms like 'group' or 'segment'; in user clustering in DnDHubs analytics.
 *   @example
 *   const node = { kind: 'clusteringExpression', algorithm: 'kmeans' };
 */
export type GranularNodeKindTaxonomy = 'identifier' | 'literal' | 'arrayExpression' | 'object' | 'binaryExpression' | 'fieldExpression' | 'logicalExpression' | 'compoundExpression' | 'documentExpression' | 'aggregateExpression' | 'conditionalExpression' | 'ifStatement' | 'switchStatement' | 'policyExpression' | 'ruleExpression' | 'conditionExpression' | 'fieldAccessExpression' | 'subjectExpression' | 'actionExpression' | 'resourceExpression' | 'rewardExpression' | 'statementExpression' | 'queryExpression' | 'mutationExpression' | 'subscriptionExpression' | 'transformExpression' | 'embeddingExpression' | 'classificationExpression' | 'clusteringExpression';

/** Primitive nodes for basic expressions */
export type PrimitiveNodeTaxonomy = 'identifier' | 'literal' | 'array' | 'objectExpression';

/** Binary operations (evolves FieldNode) */
export type BinaryOperationTaxonomy = 'binaryExpression' | 'fieldExpression';

/** Logical operations (evolves CompoundNode) */
export type LogicalOperationTaxonomy = 'logicalExpression' | 'compoundExpression';

/** Document operations (evolves DocumentNode) */
export type DocumentOperationTaxonomy = 'documentExpression' | 'aggregateExpression';

/** Control flow structures */
export type ControlFlowTaxonomy = 'conditionalExpression' | 'ifStatement' | 'switchStatement';

/** Policy-specific expressions */
export type PolicySpecificTaxonomy = 'policyExpression' | 'ruleExpression' | 'conditionExpression' | 'fieldAccessExpression';

/** StARR building blocks */
export type StarrBuildingBlockTaxonomy = 'subjectExpression' | 'actionExpression' | 'resourceExpression' | 'rewardExpression' | 'statementExpression';

/** Extensions for adapters */
export type AdapterExtensionTaxonomy = 'queryExpression' | 'mutationExpression' | 'subscriptionExpression' | 'transformExpression';

/** Extensions for AI/ML */
export type AiMlExtensionTaxonomy = 'embeddingExpression' | 'classificationExpression' | 'clusteringExpression';

export type GranularNodeKind = 
  | PrimitiveNodeTaxonomy
  | BinaryOperationTaxonomy
  | LogicalOperationTaxonomy
  | DocumentOperationTaxonomy
  | ControlFlowTaxonomy
  | PolicySpecificTaxonomy
  | StarrBuildingBlockTaxonomy
  | AdapterExtensionTaxonomy
  | AiMlExtensionTaxonomy;