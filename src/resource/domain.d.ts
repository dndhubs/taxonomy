/**
 * Enumeration of all resource domains for runtime type discrimination
 */
export type ResourceDomainTaxonomy = 
  | 'synai'
  | 'ui'
  | 'editorial'        // Renamed from 'content'
  | 'commercial'       // Renamed from 'commerce'
  | 'identity'
  | 'workflow'
  | 'communication'
  | 'analytics'
  | 'data'
  | 'integration'
  | 'infrastructure'
  | 'financial'
  | 'clinical'
  | 'operational'
  | 'regulatory'
  | 'academic'
  | 'legal'
  | 'spatial'
  | 'temporal'
  | 'storage'
  | 'ai'
  | 'research'
  | 'social'
  | 'broadcast'        // Renamed from 'media'
  | 'government'
  | 'security'         // NEW
  | 'observability'    // NEW
  | 'gaming'           // NEW
  | 'blockchain'       // NEW
  | 'geospatial';      // NEW