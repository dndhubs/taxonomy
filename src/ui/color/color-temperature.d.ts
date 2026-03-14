/**
 * @see https://github.com/dndhubs/domspec/blob/main/src/taxonomy/color-temperature-taxonomy.d.ts
 * @see https://github.com/dndhubs/domspec/wiki/ColorTemperatureTaxonomy
 * @see https://github.com/dndhubs/domspec/discussions/new?category=feedback&title=Feedback%20on%20ColorTemperatureTaxonomy
 * Union type representing ColorTemperatureTaxonomy in the DOMSpec ecosystem.
 * Defines color temperature types used across DNDHUBS platforms, including theme adjustments in Trakfox UI and lighting simulations in HealthOrb DHIS2 integrations.
 * Supports extension via CustomColorTemperature for user-defined or specialized temperatures.
 *
 * - 'warm': Represents warm color temperatures, typically below 3300K, evoking cozy, reddish-yellow tones like candlelight or sunset.
 * @alias low-kelvin
 * Classifications: Aligns with color temperature standards from CIE (Commission Internationale de l'Eclairage) and lighting design principles.
 * Identifiers: lowercase: 'warm', camelCase: 'warmTemperature', snake_case: 'warm_temperature', ALL_CAP: 'WARM', cache key: 'group:warm:temperatureId'.
 * Model Identifier Format: 'warm-{temperatureType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'incandescent'; used in DNDHUBS UI for evening modes or ambient themes.
 * @example
 * POST /api/design/temperatures for applying warm adjustments in Trakfox lighting tools.
 *
 * - 'cool': Represents cool color temperatures, typically above 5000K, producing bluish-white tones resembling daylight or overcast skies.
 * @alias high-kelvin
 * Classifications: Aligns with color temperature standards from CIE (Commission Internationale de l'Eclairage) and lighting design principles.
 * Identifiers: lowercase: 'cool', camelCase: 'coolTemperature', snake_case: 'cool_temperature', ALL_CAP: 'COOL', cache key: 'group:cool:temperatureId'.
 * Model Identifier Format: 'cool-{temperatureType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'daylight'; used in HealthOrb dashboards for alert or focus-enhancing visuals.
 * @example
 * GET /api/design/cool for retrieving cool temperature presets in Trakfox.
 *
 * - 'neutral': Represents neutral color temperatures, around 4000K-5000K, providing balanced white light without strong warm or cool bias.
 * @alias mid-kelvin
 * Classifications: Aligns with color temperature standards from CIE (Commission Internationale de l'Eclairage) and lighting design principles.
 * Identifiers: lowercase: 'neutral', camelCase: 'neutralTemperature', snake_case: 'neutral_temperature', ALL_CAP: 'NEUTRAL', cache key: 'group:neutral:temperatureId'.
 * Model Identifier Format: 'neutral-{temperatureType}-{timestamp}' (kebab-case for PostgreSQL storage).
 * Variations and Use Cases: Synonym: 'natural'; used in DNDHUBS marketplace for standard product imaging.
 * @example
 * POST /api/design/neutral for setting neutral temperatures in HealthOrb reports.
 */
export type ColorTemperatureTaxonomy = CoreColorTemperature | CustomColorTemperature;
export type CoreColorTemperature = 'warm' | 'cool' | 'neutral';
export type CustomColorTemperature = string & { __colorTemperature?: 'ColorTemperature' };