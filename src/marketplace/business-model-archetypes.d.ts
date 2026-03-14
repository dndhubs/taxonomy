// @dndhub/taxonomy/src/marketplace/index.d.ts

/**
 * Full archetype library aligned with Blueprint §3.
 * ChatGPT base (20) + Grok/Claude/Gemini peer-review additions (7).
 */
export type BusinessModelArchetypeTaxonomy =
  | 'subscription-saas'
  | 'seat-based-saas'
  | 'usage-based-saas'
  | 'hybrid-subscription-usage'
  | 'freemium'
  | 'free-trial-to-paid'
  | 'perpetual-term-license'
  | 'enterprise-license'
  | 'open-core'
  | 'managed-hosted-oss'
  | 'api-as-product'
  | 'workflow-automation'
  | 'data-as-service'
  | 'two-sided-marketplace'
  | 'managed-marketplace'
  | 'app-plugin-marketplace'
  | 'affiliate-referral'
  | 'oem-white-label'
  | 'embedded-finance'
  | 'professional-services'
  | 'managed-services'
  | 'training-certification'
  | 'outcome-based-performance'
  | 'advertising-supported'
  | 'sponsorship-patronage'
  // Peer-review additions
  | 'creator-digital-asset-sale'
  | 'ai-prompt-token-marketplace'
  | 'code-snippet-one-time-sale'
  | 'model-inference-marketplace';