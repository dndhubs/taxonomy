// @dndhub/taxonomy/src/marketplace/charge-model.d.ts

/**
 * CHANGE v0.2: Original 8 values retained; 10 new values appended.
 * Covers full Blueprint §4 pricing-mechanics library.
 */
export type ChargeModelTaxonomy =
  // Original 8 (unchanged)
  | 'none'
  | 'flat'
  | 'per_seat'
  | 'usage'
  | 'tiered_usage'
  | 'feature'
  | 'contract'
  | 'hybrid'
  | 'per_download'
  | 'lifetime'
  | 'token_credit'
  | 'take_rate'
  | 'listing_fee'
  | 'revenue_share'
  | 'outcome_fee'
  | 'advertising'
  | 'sponsorship'
  | 'per_run';