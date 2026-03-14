// @dndhub/taxonomy/src/marketplace/tier.d.ts

/** Original canonical tiers — preserved exactly */
export type CanonicalTier =
  | 'community'
  | 'pro'
  | 'premium'
  | 'enterprise';

/** Marketplace pricing tier — 'addon' is NOT a tier, it is a feature extension */
export type PricingTier = CanonicalTier | 'addon';

/** Publisher-side tier — controls fee schedule and tooling access (v0.2) */
export type PublisherTier = 'community' | 'pro' | 'premium' | 'partner';