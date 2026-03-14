/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/gradient-type-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/GradientTypeTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20GradientTypeTaxonomy
 * Union type representing GradientTypeTaxonomy in the DOMSpec ecosystem.
 * Defines gradient types used across DNDHUBS platforms, including CSS background gradients in Trakfox UI components and visual styling in HealthOrb DHIS2 integrations.
 * Supports extension via CustomGradientType for user-defined or experimental gradient types.
 *
 * - 'linear': Represents a linear gradient, where colors transition along a straight line, typically used for directional fades.
 * @alias straight-gradient
 * Classifications: Aligns with CSS Gradient standards from W3C (CSS Images Module Level 3).
 * Identifiers: lowercase: 'linear', camelCase: 'linearGradient', snake_case: 'linear_gradient', ALL_CAP: 'LINEAR', cache key: 'group:linear:gradientId'.
 * Model Identifier Format: 'linear-{gradientType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'linear-transition'; used in DNDHUBS UI for button backgrounds, headers, and overlays.
 * @example
 * POST /api/design/gradients for generating linear gradients in Trakfox styling tools.
 *
 * - 'radial': Represents a radial gradient, where colors transition outward from a central point in a circular or elliptical shape.
 * @alias circular-gradient
 * Classifications: Aligns with CSS Gradient standards from W3C (CSS Images Module Level 3).
 * Identifiers: lowercase: 'radial', camelCase: 'radialGradient', snake_case: 'radial_gradient', ALL_CAP: 'RADIAL', cache key: 'group:radial:gradientId'.
 * Model Identifier Format: 'radial-{gradientType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'radial-fade'; used in HealthOrb dashboards for spotlight effects on data visualizations.
 * @example
 * GET /api/design/radial for retrieving radial gradient presets in Trakfox.
 *
 * - 'conic': Represents a conic gradient, where colors transition around a central point in an angular manner, like a color wheel.
 * @alias angular-gradient
 * Classifications: Aligns with CSS Gradient standards from W3C (CSS Images Module Level 4).
 * Identifiers: lowercase: 'conic', camelCase: 'conicGradient', snake_case: 'conic_gradient', ALL_CAP: 'CONIC', cache key: 'group:conic:gradientId'.
 * Model Identifier Format: 'conic-{gradientType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'conical'; used in DNDHUBS marketplace for pie chart backgrounds and interactive elements.
 * @example
 * POST /api/design/conic for creating conic gradients in HealthOrb reports.
 */
export type GradientTypeTaxonomy = CoreGradientType | CustomGradientType;
export type CoreGradientType = 'linear' | 'radial' | 'conic';
export type CustomGradientType = string & { __gradientType?: 'GradientType' };