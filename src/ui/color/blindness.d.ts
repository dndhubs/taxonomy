/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/color-blindness-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ColorBlindnessTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ColorBlindnessTaxonomy
 * Union type representing ColorBlindnessTaxonomy in the DOMSpec ecosystem.
 * Defines color blindness types used across DNDHUBS platforms, including accessibility features in Trakfox UI and visual data adjustments in HealthOrb DHIS2 integrations.
 * Supports extension via CustomColorBlindness for user-defined or emerging types.
 *
 * - 'protanopia': Represents red-blind color vision deficiency where red cones are absent, leading to confusion between red and green.
 * @alias red-blind
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'protanopia', camelCase: 'protanopiaType', snake_case: 'protanopia_type', ALL_CAP: 'PROTANOPIA', cache key: 'group:protanopia:blindnessId'.
 * Model Identifier Format: 'protanopia-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'red-blindness'; used in DNDHUBS accessibility tools to simulate and adjust UI colors for affected users.
 * @example
 * POST /api/accessibility/simulate for applying protanopia filters in Trakfox design previews.
 *
 * - 'protanomaly': Represents red-weak color vision deficiency where red cones are anomalous, causing reduced sensitivity to red.
 * @alias red-weak
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'protanomaly', camelCase: 'protanomalyType', snake_case: 'protanomaly_type', ALL_CAP: 'PROTANOMALY', cache key: 'group:protanomaly:blindnessId'.
 * Model Identifier Format: 'protanomaly-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'red-weakness'; used in HealthOrb dashboards to enhance color contrasts for mild cases.
 * @example
 * GET /api/accessibility/protanomaly for retrieving adjusted palettes in Trakfox.
 *
 * - 'deuteranopia': Represents green-blind color vision deficiency where green cones are absent, leading to confusion between green and red.
 * @alias green-blind
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'deuteranopia', camelCase: 'deuteranopiaType', snake_case: 'deuteranopia_type', ALL_CAP: 'DEUTERANOPIA', cache key: 'group:deuteranopia:blindnessId'.
 * Model Identifier Format: 'deuteranopia-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'green-blindness'; used in DNDHUBS marketplace for color-safe icon designs.
 * @example
 * POST /api/accessibility/deuteranopia for simulating deuteranopia in HealthOrb visualizations.
 *
 * - 'deuteranomaly': Represents green-weak color vision deficiency where green cones are anomalous, causing reduced sensitivity to green.
 * @alias green-weak
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'deuteranomaly', camelCase: 'deuteranomalyType', snake_case: 'deuteranomaly_type', ALL_CAP: 'DEUTERANOMALY', cache key: 'group:deuteranomaly:blindnessId'.
 * Model Identifier Format: 'deuteranomaly-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'green-weakness'; used in Trakfox beta for adaptive theme adjustments.
 * @example
 * GET /api/accessibility/deuteranomaly for fetching deuteranomaly-compatible schemes in DNDHUBS apps.
 *
 * - 'tritanopia': Represents blue-blind color vision deficiency where blue cones are absent, leading to confusion between blue and green or yellow.
 * @alias blue-blind
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'tritanopia', camelCase: 'tritanopiaType', snake_case: 'tritanopia_type', ALL_CAP: 'TRITANOPIA', cache key: 'group:tritanopia:blindnessId'.
 * Model Identifier Format: 'tritanopia-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'blue-blindness'; used in HealthOrb reports for blue-yellow contrast enhancements.
 * @example
 * POST /api/accessibility/tritanopia for generating tritanopia simulations in Trakfox.
 *
 * - 'tritanomaly': Represents blue-weak color vision deficiency where blue cones are anomalous, causing reduced sensitivity to blue.
 * @alias blue-weak
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'tritanomaly', camelCase: 'tritanomalyType', snake_case: 'tritanomaly_type', ALL_CAP: 'TRITANOMALY', cache key: 'group:tritanomaly:blindnessId'.
 * Model Identifier Format: 'tritanomaly-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'blue-weakness'; used in DNDHUBS design systems for rare case accommodations.
 * @example
 * GET /api/accessibility/tritanomaly for retrieving tritanomaly adjustments in HealthOrb.
 *
 * - 'achromatopsia': Represents total color blindness where all cone cells are non-functional, resulting in grayscale vision.
 * @alias total-color-blindness
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'achromatopsia', camelCase: 'achromatopsiaType', snake_case: 'achromatopsia_type', ALL_CAP: 'ACHROMATOPSIA', cache key: 'group:achromatopsia:blindnessId'.
 * Model Identifier Format: 'achromatopsia-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'monochromacy'; used in Trakfox for high-contrast monochrome modes.
 * @example
 * POST /api/accessibility/achromatopsia for creating achromatopsia-friendly interfaces in DNDHUBS.
 *
 * - 'achromatomaly': Represents partial color blindness where cone cells have reduced function, leading to muted colors.
 * @alias partial-color-blindness
 * Classifications: Aligns with medical standards from the World Health Organization (WHO) and accessibility guidelines like WCAG.
 * Identifiers: lowercase: 'achromatomaly', camelCase: 'achromatomalyType', snake_case: 'achromatomaly_type', ALL_CAP: 'ACHROMATOMALY', cache key: 'group:achromatomaly:blindnessId'.
 * Model Identifier Format: 'achromatomaly-{blindnessType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'incomplete achromatopsia'; used in HealthOrb for desaturated color adaptations.
 * @example
 * GET /api/accessibility/achromatomaly for fetching achromatomaly schemes in Trakfox.
 */
export type ColorBlindnessTaxonomy = CoreColorBlindness | CustomColorBlindness;
export type CoreColorBlindness = 'protanopia' | 'protanomaly' | 'deuteranopia' | 'deuteranomaly' | 'tritanopia' | 'tritanomaly' | 'achromatopsia' | 'achromatomaly';
export type CustomColorBlindness = string & { __colorBlindness?: 'ColorBlindness' };