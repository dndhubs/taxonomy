export type EventRuntimeTaxonomy = CoreRuntimeTaxonomy | CustomRuntimeTaxonomy;
export type CoreRuntimeTaxonomy = 'library' | 'router' | 'route' | 'client' | 'server' | 'cli' | 'edge' | 'worker' | 'mobile' | 'hybrid' | 'fluxr' | 'synai' | 'universal' | 'auth' 
| 'analytics' | 'ai' | 'menu' | 'navigation' | 'build' | 'test' | 'deploy' | 'unknown';
export type CustomRuntimeTaxonomy = string & { __eventRuntime?: 'CustomEventRuntime' };
