/**
 * Union type representing ARIARoleTaxonomy in the SynAI UI ecosystem, defining ARIA roles for accessibility in components via semantic HTML and WCAG compliance.
 * These roles align with W3C ARIA 1.2 standards, used for dialogs, regions, interactive elements across PortalKeys to ensure screen reader/keyboard support.
 * Each variant includes details for consistency in storage (e.g., as aria-role attributes in configs) and validation (e.g., in @framr/utils for a11y checks).
 *
 */
export type ARIARoleTaxonomy = 'dialog' | 'region' | 'progressbar' | 'button' | 'menu' | 'tablist' | 'presentation' | 'alert' | 'tooltip' | 'navigation' | 'main' | 'complementary' | 'search' | 'form' | 'listbox' | 'tab' | 'tabpanel' | 'alertdialog' | 'status' | 'log' | 'marquee';