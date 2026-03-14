/**
 * Union type representing PortalVariant in the Synai UI ecosystem, defining style flavors for visual customization in components via @synai/theme.
 * These variants align with Material UI/Ant Design patterns for filled/outlined styles, used for buttons/modals across PortalKeys.
 * Each variant includes details for consistency in storage (e.g., theme overrides in JSON) and validation (e.g., in @framr/utils).
 *
 */
export type PortalVariantTaxonomy = 'filled' | 'outlined' | 'ghost' | 'soft' | 'solid' | 'gradient' | 'glass' | 'elevated' | 'flat' | 'minimal';