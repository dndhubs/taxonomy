/**
 * @see https://github.com/dndhubs/taxonomy/blob/main/color-harmony-taxonomy.d.ts
 * @see https://github.com/dndhubs/taxonomy/wiki/ColorHarmonyTaxonomy
 * @see https://github.com/dndhubs/taxonomy/discussions/new?category=general&title=Feedback%20on%20ColorHarmonyTaxonomy
 * Union type representing ColorHarmonyTaxonomy in the DOMSpec ecosystem.
 * Defines color harmony types used across DNDHUBS platforms, including UI design in Trakfox and visual data representations in HealthOrb DHIS2 integrations.
 * Supports extension via CustomColorHarmony for user-defined harmony types.
 *
 * - 'complementary': Represents a color scheme using colors opposite each other on the color wheel for high contrast.
 * @alias opposite
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'complementary', camelCase: 'complementaryHarmony', snake_case: 'complementary_harmony', ALL_CAP: 'COMPLEMENTARY', cache key: 'group:complementary:harmonyId'.
 * Model Identifier Format: 'complementary-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'contrast'; used in DNDHUBS UI components for button and background pairings.
 * @example
 * POST /api/design/harmonies for generating complementary schemes in Trakfox design tools.
 *
 * - 'analogous': Represents a color scheme using colors adjacent on the color wheel for harmonious blends.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'analogous', camelCase: 'analogousHarmony', snake_case: 'analogous_harmony', ALL_CAP: 'ANALOGOUS', cache key: 'group:analogous:harmonyId'.
 * Model Identifier Format: 'analogous-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'adjacent'; used in HealthOrb dashboards for subtle gradient backgrounds.
 * @example
 * GET /api/design/analogous for retrieving analogous palettes in Trakfox.
 *
 * - 'triadic': Represents a color scheme using three colors evenly spaced on the color wheel for balanced vibrancy.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'triadic', camelCase: 'triadicHarmony', snake_case: 'triadic_harmony', ALL_CAP: 'TRIADIC', cache key: 'group:triadic:harmonyId'.
 * Model Identifier Format: 'triadic-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'triangle'; used in DNDHUBS marketplace icons for dynamic visuals.
 * @example
 * POST /api/design/triadic for creating triadic themes in HealthOrb.
 *
 * - 'tetradic': Represents a color scheme using four colors forming a rectangle on the color wheel for rich variety.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'tetradic', camelCase: 'tetradicHarmony', snake_case: 'tetradic_harmony', ALL_CAP: 'TETRADIC', cache key: 'group:tetradic:harmonyId'.
 * Model Identifier Format: 'tetradic-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'rectangle'; used in Trakfox beta UI for complex layouts.
 * @example
 * GET /api/design/tetradic for fetching tetradic schemes in DNDHUBS apps.
 *
 * - 'split-complementary': Represents a color scheme using a base color and two adjacent to its complement for nuanced contrast.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'split-complementary', camelCase: 'splitComplementaryHarmony', snake_case: 'split_complementary_harmony', ALL_CAP: 'SPLIT_COMPLEMENTARY', cache key: 'group:split-complementary:harmonyId'.
 * Model Identifier Format: 'split-complementary-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'split-contrast'; used in HealthOrb reports for highlight accents.
 * @example
 * POST /api/design/split-complementary for generating split-complementary palettes in Trakfox.
 *
 * - 'square': Represents a color scheme using four colors evenly spaced on the color wheel for bold equilibrium.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'square', camelCase: 'squareHarmony', snake_case: 'square_harmony', ALL_CAP: 'SQUARE', cache key: 'group:square:harmonyId'.
 * Model Identifier Format: 'square-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'quad'; used in DNDHUBS design systems for thematic consistency.
 * @example
 * GET /api/design/square for retrieving square harmonies in HealthOrb.
 *
 * - 'monochromatic': Represents a color scheme using variations in lightness and saturation of a single color for subtlety.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'monochromatic', camelCase: 'monochromaticHarmony', snake_case: 'monochromatic_harmony', ALL_CAP: 'MONOCHROMATIC', cache key: 'group:monochromatic:harmonyId'.
 * Model Identifier Format: 'monochromatic-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'mono'; used in Trakfox minimalistic interfaces.
 * @example
 * POST /api/design/monochromatic for creating monochromatic themes in DNDHUBS.
 *
 * - 'double-complementary': Represents a color scheme using two complementary pairs for enhanced depth.
 * Classifications: Aligns with color theory standards, such as those from Adobe Color or CSS design principles.
 * Identifiers: lowercase: 'double-complementary', camelCase: 'doubleComplementaryHarmony', snake_case: 'double_complementary_harmony', ALL_CAP: 'DOUBLE_COMPLEMENTARY', cache key: 'group:double-complementary:harmonyId'.
 * Model Identifier Format: 'double-complementary-{harmonyType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'double-contrast'; used in HealthOrb visualizations for layered data.
 * @example
 * GET /api/design/double-complementary for fetching double-complementary schemes in Trakfox.
 */
export type ColorHarmonyTaxonomy = CoreColorHarmony | CustomColorHarmony;
export type CoreColorHarmony = 'complementary' | 'analogous' | 'triadic' | 'tetradic' | 'split-complementary' | 'square' | 'monochromatic' | 'double-complementary';
export type CustomColorHarmony = string & { __colorHarmony?: 'ColorHarmony' };