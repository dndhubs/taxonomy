export type CoreNidPrefix =
  | 'nid' // default / universal
  | 'cli' // client/browser
  | 'srv' // server
  | 'usr' // server
  | 'edg' // edge/worker
  | 'mob' // mobile
  | 'hyb' // hybrid
  | 'rou' // router
  | 'aiw' // ai worker
  | 'aut' // auth
  | 'met' // metrics/telemetry
  | 'tst' // test
  | 'bld' // build
  | 'dpl';// deploy

export type CustomNidPrefix = string & { __nidPrefix?: 'NidPrefix' };
export type NidPrefixTaxonomy = CoreNidPrefix | CustomNidPrefix;