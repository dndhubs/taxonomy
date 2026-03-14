/**
 * Union type representing all supported breakpoint and media-feature identifiers in the DOMSpec ecosystem.
 * These values are used for responsive design, conditional rendering, CSS overrides, and runtime feature detection across platforms (Trakfox, DnDHubs, HealthOrb, Fluxr FAST, etc.).
 *
 * The taxonomy is intentionally append-only to preserve numeric map stability for runtime performance.
 *
 * - 'base': Default fallback (applies to all widths, smallest common denominator).
 *   Identifiers: lowercase: 'base', camelCase: 'baseBreakpoint', ALL_CAP: 'BASE', cache key: 'bp:base'.
 *   Model Identifier Format: 'breakpoint-base'.
 *   Example Usage: `@media (min-width: 0)` – always matches; used as reset in Trakfox form layouts.
 *
 * - 'xs': Extra small devices (< 480px).
 *   Identifiers: lowercase: 'xs', camelCase: 'xsBreakpoint', ALL_CAP: 'XS', cache key: 'bp:xs'.
 *   Example Usage: Mobile-first overrides in DnDHubs marketplace cards.
 *
 * - 'sm': Small devices (≥ 480px).
 *   Identifiers: lowercase: 'sm', camelCase: 'smBreakpoint', ALL_CAP: 'SM', cache key: 'bp:sm'.
 *
 * - 'md': Medium devices (≥ 768px).
 *   Identifiers: lowercase: 'md', camelCase: 'mdBreakpoint', ALL_CAP: 'MD', cache key: 'bp:md'.
 *
 * - 'lg': Large devices (≥ 992px).
 *   Identifiers: lowercase: 'lg', camelCase: 'lgBreakpoint', ALL_CAP: 'LG', cache key: 'bp:lg'.
 *
 * - 'xl': Extra large (≥ 1200px).
 *   Identifiers: lowercase: 'xl', camelCase: 'xlBreakpoint', ALL_CAP: 'XL', cache key: 'bp:xl'.
 *
 * - 'xxl': XXL (≥ 1400px).
 *   Identifiers: lowercase: 'xxl', camelCase: 'xxlBreakpoint', ALL_CAP: 'XXL', cache key: 'bp:xxl'.
 *
 * - 'xxxl': XXXL (≥ 1920px).
 *   Identifiers: lowercase: 'xxxl', camelCase: 'xxxlBreakpoint', ALL_CAP: 'XXXL', cache key: 'bp:xxxl'.
 *
 * - 'mobile': Semantic group covering xs–sm (portrait phones + small tablets).
 *   Identifiers: lowercase: 'mobile', camelCase: 'mobileBreakpoint', cache key: 'bp:mobile'.
 *   Example Usage: `useBreakpoint('mobile')` in Trakfox navigation to switch to hamburger menu.
 *
 * - 'tablet': Semantic group covering md.
 *   Identifiers: lowercase: 'tablet', camelCase: 'tabletBreakpoint', cache key: 'bp:tablet'.
 *
 * - 'desktop': Semantic group covering lg and above.
 *   Identifiers: lowercase: 'desktop', camelCase: 'desktopBreakpoint', cache key: 'bp:desktop'.
 *
 * - 'all': Matches every device (used for global styles or resets).
 *   Identifiers: lowercase: 'all', camelCase: 'allBreakpoint', cache key: 'bp:all'.
 *
 * - 'touch': Devices with coarse pointers and no hover capability.
 *   Identifiers: lowercase: 'touch', camelCase: 'touchCapable', cache key: 'bp:touch'.
 *   Example Usage: Larger tap targets in HealthOrb DHIS2 mobile forms.
 *
 * - 'hover': Devices capable of hover (mouse/trackpad).
 *   Identifiers: lowercase: 'hover', camelCase: 'hoverCapable', cache key: 'bp:hover'.
 *
 * - 'high-res': High-DPI / Retina displays (device-pixel-ratio ≥ 2).
 *   Identifiers: lowercase: 'high-res', camelCase: 'highRes', cache key: 'bp:high-res'.
 *
 * - 'low-res': Standard DPI displays.
 *   Identifiers: lowercase: 'low-res', camelCase: 'lowRes', cache key: 'bp:low-res'.
 *
 * - 'dark': User prefers dark color scheme.
 *   Identifiers: lowercase: 'dark', camelCase: 'darkMode', cache key: 'bp:dark'.
 *
 * - 'light': User prefers light color scheme.
 *   Identifiers: lowercase: 'light', camelCase: 'lightMode', cache key: 'bp:light'.
 *
 * - 'reduced-motion': User prefers reduced motion.
 *   Identifiers: lowercase: 'reduced-motion', camelCase: 'reducedMotion', cache key: 'bp:reduced-motion'.
 *
 * - 'high-contrast': User enabled high/forced contrast mode.
 *   Identifiers: lowercase: 'high-contrast', camelCase: 'highContrast', cache key: 'bp:high-contrast'.
 *
 * - 'print': Print stylesheet context.
 *   Identifiers: lowercase: 'print', camelCase: 'printMode', cache key: 'bp:print'.
 *
 * - 'speech': Screen-reader / aural context.
 *   Identifiers: lowercase: 'speech', camelCase: 'speechMode', cache key: 'bp:speech'.
 *
 * - 'landscape': Device in landscape orientation.
 *   Identifiers: lowercase: 'landscape', camelCase: 'landscapeMode', cache key: 'bp:landscape'.
 *
 * - 'portrait': Device in portrait orientation.
 *   Identifiers: lowercase: 'portrait', camelCase: 'portraitMode', cache key: 'bp:portrait'.
 *
 * - 'wide-gamut': Display supports P3 / wide color gamut.
 *   Identifiers: lowercase: 'wide-gamut', camelCase: 'wideGamut', cache key: 'bp:wide-gamut'.
 *
 * - 'srgb': Display limited to sRGB gamut.
 *   Identifiers: lowercase: 'srgb', camelCase: 'srgbOnly', cache key: 'bp:srgb'.
 */
export type BreakpointTaxonomy =
  // Standard layout breakpoints (width-based)
  | "base" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl"
  // Semantic device groups
  | "mobile" | "tablet" | "desktop" | "all"
  // Interaction / Input characteristics
  | "touch" | "hover"
  // Device/Sensor capabilities
  | "high-res" | "low-res"
  // User preference media-features
  | "dark" | "light" | "reduced-motion" | "high-contrast"
  // Environmental media types
  | "print" | "speech" | "landscape" | "portrait" | "wide-gamut" | "srgb";

/**
 * Width-based breakpoint keys for standard responsive design
 */
export type WidthBreakpointKey = Extract<BreakpointTaxonomy, 
  "base" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl"
>;

/**
 * Semantic device group keys
 */
export type SemanticBreakpointKey = Extract<BreakpointTaxonomy,
  "mobile" | "tablet" | "desktop" | "all"
>;