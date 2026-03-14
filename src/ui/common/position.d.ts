/**
 * Union type representing PositionTaxonomy in the Framr UI ecosystem, defining positioning for layout control in components via Tailwind CSS utilities.
 * These positions align with CSS standards and Remix responsive patterns, used for overlays/menus across PortalKeys.
 * Each variant includes details for consistency in storage (e.g., layout configs) and validation.
 *
 */
export type PositionTaxonomy = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky' | 'floating' | 'anchored' | 'fullscreen' | 'inline';