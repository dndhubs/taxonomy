/**
 * Union type representing ThemeModeTaxonomy in the DOMSpec ecosystem.
 * Defines theme modes used across DNDHUBS platforms, including UI theme switching in Trakfox components and adaptive interfaces in HealthOrb DHIS2 integrations.
 * Supports extension via CustomThemeMode for user-defined or contextual modes.
 *
 */
export type ThemeModeTaxonomy = 'light' | 'dark' | 'system' | 'auto';