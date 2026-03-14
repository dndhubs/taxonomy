export type PortalKeyTaxonomy = CorePortalKey | CustomPortalKey;
export type CustomPortalKey = string & { __name?: 'CustomPortalKey' };
export type CorePortalKey = 
  | 'header' | 'nav' | 'main' | 'aside' | 'footer' 
  | 'modal' | 'toast' | 'drawer' | 'panel' | 'toolbar'
  | 'sidebar' | 'content' | 'overlay' | 'backdrop'
  | 'quickbar';