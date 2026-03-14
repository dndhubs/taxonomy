// @dndhub/taxonomy/src/marketplace/index.d.ts
/**
 * CHANGE v0.2: 'adapter' appeared twice in original source; deduplicated.
 * All 24 categories now covered across 5 semantic groups.
 */
export type DndhubProductCategoryTaxonomy =
  // Apps & packaged software
  | 'pwa'
  | 'web-app'
  | 'android-app'
  | 'ios-app'
  | 'desktop-app'
  | 'flutter-app'
  // AI & automation
  | 'prompt'
  | 'synthian'
  | 'workflow'
  | 'model'
  // Code, adapters & reusable building blocks
  | 'scripts'
  | 'code'
  | 'snippet'
  | 'adapter'
  | 'library'
  | 'service'
  | 'plugin'
  | 'template'
  // Data
  | 'dataset'
  // Media & creative assets
  | 'video'
  | 'audio'
  | 'graphics'
  | 'photo'
  | '3d';