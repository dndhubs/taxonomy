// @dndhub/taxonomy/src/marketplace/billing-model.d.ts

/**./dndhub-product-category.js
 * CHANGE v0.2: Original 5 values retained; 3 new values ./dndhub-product-category-group.js
 */
export type BillingModelTaxonomy =
  | 'one_time'
  | 'subscription'
  | 'pay_as_you_go'
  | 'invoice'
  | 'prepaid'
  | 'credit_burn'
  | 'revenue_share'
  | 'commission';