/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/palette-export-format-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/PaletteExportFormatTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20PaletteExportFormatTaxonomy
 * Union type representing PaletteExportFormatTaxonomy in the DOMSpec ecosystem.
 * Defines palette export formats used across DNDHUBS platforms, including file export options in Trakfox design tools and integration outputs in HealthOrb DHIS2.
 * Supports extension via CustomPaletteExportFormat for user-defined or proprietary formats.
 *
 * - 'json': Represents JSON format for exporting palettes as structured data, suitable for data interchange and API consumption.
 * @alias json-export
 * Classifications: Aligns with JSON standards (RFC 8259) and data serialization practices.
 * Identifiers: lowercase: 'json', camelCase: 'jsonFormat', snake_case: 'json_format', ALL_CAP: 'JSON', cache key: 'group:json:formatId'.
 * Model Identifier Format: 'json-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'data-json'; used in DNDHUBS APIs for palette sharing and backend integrations.
 * @example
 * POST /api/palettes/export/json for generating JSON palette files in Trakfox.
 *
 * - 'css': Represents CSS format for exporting palettes as stylesheets with variables or classes for web styling.
 * @alias css-export
 * Classifications: Aligns with CSS standards from W3C (Cascading Style Sheets Level 3).
 * Identifiers: lowercase: 'css', camelCase: 'cssFormat', snake_case: 'css_format', ALL_CAP: 'CSS', cache key: 'group:css:formatId'.
 * Model Identifier Format: 'css-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'stylesheet'; used in HealthOrb web components for direct theme application.
 * @example
 * GET /api/palettes/export/css for retrieving CSS palette exports in Trakfox.
 *
 * - 'scss': Represents SCSS format for exporting palettes as Sass variables, enabling modular CSS preprocessing.
 * @alias scss-export
 * Classifications: Aligns with Sass (Syntactically Awesome Style Sheets) standards.
 * Identifiers: lowercase: 'scss', camelCase: 'scssFormat', snake_case: 'scss_format', ALL_CAP: 'SCSS', cache key: 'group:scss:formatId'.
 * Model Identifier Format: 'scss-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'sass'; used in DNDHUBS frontend builds for customizable themes.
 * @example
 * POST /api/palettes/export/scss for creating SCSS palette files in HealthOrb.
 *
 * - 'tailwind': Represents Tailwind format for exporting palettes as configuration objects for Tailwind CSS frameworks.
 * @alias tailwind-export
 * Classifications: Aligns with Tailwind CSS framework conventions for utility-first styling.
 * Identifiers: lowercase: 'tailwind', camelCase: 'tailwindFormat', snake_case: 'tailwind_format', ALL_CAP: 'TAILWIND', cache key: 'group:tailwind:formatId'.
 * Model Identifier Format: 'tailwind-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'utility-css'; used in Trakfox beta for rapid prototyping with custom colors.
 * @example
 * GET /api/palettes/export/tailwind for fetching Tailwind-compatible exports in DNDHUBS apps.
 *
 * - 'pdf': Represents PDF format for exporting palettes as printable documents with color swatches and details.
 * @alias pdf-export
 * Classifications: Aligns with PDF standards (ISO 32000) for document portability.
 * Identifiers: lowercase: 'pdf', camelCase: 'pdfFormat', snake_case: 'pdf_format', ALL_CAP: 'PDF', cache key: 'group:pdf:formatId'.
 * Model Identifier Format: 'pdf-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'printable'; used in HealthOrb reports for color reference sheets.
 * @example
 * POST /api/palettes/export/pdf for generating PDF palette documents in Trakfox.
 *
 * - 'ase': Represents ASE (Adobe Swatch Exchange) format for exporting palettes compatible with Adobe applications like Photoshop.
 * @alias ase-export
 * Classifications: Aligns with Adobe color exchange standards for creative software interoperability.
 * Identifiers: lowercase: 'ase', camelCase: 'aseFormat', snake_case: 'ase_format', ALL_CAP: 'ASE', cache key: 'group:ase:formatId'.
 * Model Identifier Format: 'ase-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'adobe-swatch'; used in DNDHUBS design workflows for professional graphic integrations.
 * @example
 * GET /api/palettes/export/ase for retrieving ASE files in HealthOrb.
 *
 * - 'sketch': Represents Sketch format for exporting palettes as files compatible with Sketch design software.
 * @alias sketch-export
 * Classifications: Aligns with Sketch app palette standards for UI/UX design tools.
 * Identifiers: lowercase: 'sketch', camelCase: 'sketchFormat', snake_case: 'sketch_format', ALL_CAP: 'SKETCH', cache key: 'group:sketch:formatId'.
 * Model Identifier Format: 'sketch-{exportFormat}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'sketch-palette'; used in Trakfox for exporting to vector design environments.
 * @example
 * POST /api/palettes/export/sketch for creating Sketch palette exports in DNDHUBS.
 */
export type PaletteExportFormatTaxonomy = CorePaletteExportFormat | CustomPaletteExportFormat;
export type CorePaletteExportFormat = 'json' | 'css' | 'scss' | 'tailwind' | 'pdf' | 'ase' | 'sketch';
export type CustomPaletteExportFormat = string & { __paletteExportFormat?: 'PaletteExportFormat' };