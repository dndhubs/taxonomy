/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/palette-algorithm-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/PaletteAlgorithmTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20PaletteAlgorithmTaxonomy
 * Union type representing PaletteAlgorithmTaxonomy in the DOMSpec ecosystem.
 * Defines palette generation algorithms used across DNDHUBS platforms, including color palette creation in Trakfox design tools and adaptive coloring in HealthOrb DHIS2 integrations.
 * Supports extension via CustomPaletteAlgorithm for user-defined or advanced algorithms.
 *
 * - 'harmony': Represents algorithms based on color harmony rules, such as complementary or analogous schemes, to create balanced palettes.
 * @alias rule-based-harmony
 * Classifications: Aligns with color theory standards, including those from Adobe Color and CSS design principles.
 * Identifiers: lowercase: 'harmony', camelCase: 'harmonyAlgorithm', snake_case: 'harmony_algorithm', ALL_CAP: 'HARMONY', cache key: 'group:harmony:algorithmId'.
 * Model Identifier Format: 'harmony-{algorithmType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'harmonic'; used in DNDHUBS UI for generating thematic color sets in design components.
 * @example
 * POST /api/palettes/generate for creating harmony-based palettes in Trakfox tools.
 *
 * - 'golden': Represents algorithms utilizing the golden ratio (phi ≈ 1.618) for proportional color distribution and aesthetic appeal.
 * @alias phi-based
 * Classifications: Aligns with mathematical design principles, such as Fibonacci sequences and golden ratio in art/UI.
 * Identifiers: lowercase: 'golden', camelCase: 'goldenAlgorithm', snake_case: 'golden_algorithm', ALL_CAP: 'GOLDEN', cache key: 'group:golden:algorithmId'.
 * Model Identifier Format: 'golden-{algorithmType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'fibonacci'; used in HealthOrb visualizations for proportionally balanced dashboards.
 * @example
 * GET /api/palettes/golden for retrieving golden ratio palettes in Trakfox.
 *
 * - 'perceptual': Represents algorithms focused on perceptual uniformity, using color spaces like LAB or OKLAB for even color transitions.
 * @alias uniform-perception
 * Classifications: Aligns with color science standards, such as CIE LAB and perceptual models in tools like ColorBrewer.
 * Identifiers: lowercase: 'perceptual', camelCase: 'perceptualAlgorithm', snake_case: 'perceptual_algorithm', ALL_CAP: 'PERCEPTUAL', cache key: 'group:perceptual:algorithmId'.
 * Model Identifier Format: 'perceptual-{algorithmType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'lab-based'; used in DNDHUBS marketplace for color-blind accessible palettes.
 * @example
 * POST /api/palettes/perceptual for generating perceptually uniform schemes in HealthOrb.
 *
 * - 'ai': Represents algorithms leveraging artificial intelligence, such as machine learning models, for dynamic and context-aware palette generation.
 * @alias ml-generated
 * Classifications: Aligns with AI-driven design standards, integrating models like GANs or neural networks for color prediction.
 * Identifiers: lowercase: 'ai', camelCase: 'aiAlgorithm', snake_case: 'ai_algorithm', ALL_CAP: 'AI', cache key: 'group:ai:algorithmId'.
 * Model Identifier Format: 'ai-{algorithmType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'neural'; used in Trakfox beta for automated theme suggestions based on user input.
 * @example
 * GET /api/palettes/ai for fetching AI-generated palettes in DNDHUBS apps.
 */
export type PaletteAlgorithmTaxonomy = CorePaletteAlgorithm | CustomPaletteAlgorithm;
export type CorePaletteAlgorithm = 'harmony' | 'golden' | 'perceptual' | 'ai';
export type CustomPaletteAlgorithm = string & { __paletteAlgorithm?: 'PaletteAlgorithm' };