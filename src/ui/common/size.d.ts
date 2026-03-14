/**
 * Union type representing SizeTaxonomy in the Framr UI ecosystem, defining size variants for responsive scaling in components via Tailwind CSS classes.
 * These sizes align with breakpoints in Remix apps and WCAG for readability, used for widths/heights across PortalKeys.
 * Each variant includes details for consistency in storage (e.g., layout configs in PostgreSQL) and validation (e.g., in @framr/utils).
 *
 */
export type SizeTaxonomy = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'auto' | 'content' | 'viewport';