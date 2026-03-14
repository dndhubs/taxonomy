/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/palette-mode-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/PaletteModeTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20PaletteModeTaxonomy
 * Union type representing PaletteModeTaxonomy in the DOMSpec ecosystem.
 * Defines palette modes used across DNDHUBS platforms, including theme modes in Trakfox UI components and color scheme adjustments in HealthOrb DHIS2 integrations.
 * Supports extension via CustomPaletteMode for user-defined or specialized palette modes.
 *
 * - 'light': Represents a light palette mode, characterized by high brightness, white backgrounds, and dark text for optimal readability in bright environments.
 * @alias light-mode
 * Classifications: Aligns with UI/UX design standards, such as Material Design themes and WCAG accessibility for contrast.
 * Identifiers: lowercase: 'light', camelCase: 'lightPalette', snake_case: 'light_palette', ALL_CAP: 'LIGHT', cache key: 'group:light:paletteId'.
 * Model Identifier Format: 'light-{paletteMode}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'day-mode'; used in DNDHUBS applications for default daytime themes and high-visibility interfaces.
 * @example
 * POST /api/themes/palettes for applying light mode in Trakfox user settings.
 *
 * - 'dark': Represents a dark palette mode, featuring low brightness, black backgrounds, and light text to reduce eye strain in low-light conditions.
 * @alias dark-mode
 * Classifications: Aligns with UI/UX design standards, such as Material Design themes and WCAG accessibility for contrast.
 * Identifiers: lowercase: 'dark', camelCase: 'darkPalette', snake_case: 'dark_palette', ALL_CAP: 'DARK', cache key: 'group:dark:paletteId'.
 * Model Identifier Format: 'dark-{paletteMode}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'night-mode'; used in HealthOrb dashboards for evening use and OLED screen optimization.
 * @example
 * GET /api/themes/dark for retrieving dark mode configurations in Trakfox.
 *
 * - 'vibrant': Represents a vibrant palette mode, emphasizing high saturation and bold colors for energetic and engaging visuals.
 * @alias bold-mode
 * Classifications: Aligns with UI/UX design standards, such as Material Design themes and color psychology principles.
 * Identifiers: lowercase: 'vibrant', camelCase: 'vibrantPalette', snake_case: 'vibrant_palette', ALL_CAP: 'VIBRANT', cache key: 'group:vibrant:paletteId'.
 * Model Identifier Format: 'vibrant-{paletteMode}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'energetic'; used in DNDHUBS marketplace for promotional banners and dynamic content.
 * @example
 * POST /api/design/vibrant for generating vibrant palettes in HealthOrb visualizations.
 *
 * - 'pastel': Represents a pastel palette mode, utilizing soft, light colors with low saturation for a calming and subtle aesthetic.
 * @alias soft-mode
 * Classifications: Aligns with UI/UX design standards, such as Material Design themes and color psychology principles.
 * Identifiers: lowercase: 'pastel', camelCase: 'pastelPalette', snake_case: 'pastel_palette', ALL_CAP: 'PASTEL', cache key: 'group:pastel:paletteId'.
 * Model Identifier Format: 'pastel-{paletteMode}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'gentle'; used in Trakfox beta for wellness-focused interfaces and minimalistic designs.
 * @example
 * GET /api/design/pastel for fetching pastel schemes in DNDHUBS apps.
 *
 * - 'muted': Represents a muted palette mode, featuring desaturated colors and neutral tones for a sophisticated and understated look.
 * @alias neutral-mode
 * Classifications: Aligns with UI/UX design standards, such as Material Design themes and color psychology principles.
 * Identifiers: lowercase: 'muted', camelCase: 'mutedPalette', snake_case: 'muted_palette', ALL_CAP: 'MUTED', cache key: 'group:muted:paletteId'.
 * Model Identifier Format: 'muted-{paletteMode}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'subdued'; used in HealthOrb reports for professional data presentations.
 * @example
 * POST /api/themes/muted for setting muted mode in Trakfox enterprise features.
 */
export type PaletteModeTaxonomy = CorePaletteMode | CustomPaletteMode;
export type CorePaletteMode = 'light' | 'dark' | 'vibrant' | 'pastel' | 'muted';
export type CustomPaletteMode = string & { __paletteMode?: 'PaletteMode' };