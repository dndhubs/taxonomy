/**
 * Union type for all valid CSS `list-style-type` values, derived from MDN and CSS Lists and Counters Module Level 3.
 * Supports unordered (`<ul>`) and ordered (`<ol>`) lists, including symbols, numbering systems, alphabetic systems,
 * international styles, custom strings, and counter styles. Used in `AtomicUlProps` and `AtomicOlProps` for type-safe styling.
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type
 * @see https://www.w3.org/TR/css-lists-3/
 */
export type ListStyleTypeTaxonomy =
  // Unordered List Styles (Common Symbols)
  | 'disc'           // Filled circle (default for <ul>)
  | 'circle'         // Open circle
  | 'square'         // Filled square
  | 'none'           // No marker

  // Ordered List Styles (Numeric and Alphabetic)
  | 'decimal'        // 1, 2, 3, ...
  | 'decimal-leading-zero'  // 01, 02, 03, ...
  | 'lower-alpha'    // a, b, c, ...
  | 'upper-alpha'    // A, B, C, ...
  | 'lower-roman'    // i, ii, iii, ...
  | 'upper-roman'    // I, II, III, ...

  // International Numbering Systems
  | 'lower-greek'    // α, β, γ, ...
  | 'armenian'       // Armenian numerals (e.g., Ա, Բ, Գ)
  | 'georgian'       // Georgian numerals (e.g., ან, ბან, გან)
  | 'hebrew'         // Hebrew numerals (e.g., א, ב, ג)
  | 'cjk-decimal'    // Chinese decimal (e.g., 一, 二, 三)
  | 'trad-chinese-informal'  // Traditional Chinese informal (e.g., 壹, 貳, 參)
  | 'trad-chinese-formal'    // Traditional Chinese formal
  | 'simplified-chinese-informal'  // Simplified Chinese informal
  | 'simplified-chinese-formal'    // Simplified Chinese formal
  | 'japanese-informal'  // Japanese informal (e.g., 一, 二, 三)
  | 'japanese-formal'    // Japanese formal
  | 'korean-hangul-formal'  // Korean Hangul formal
  | 'korean-hanja-informal'  // Korean Hanja informal
  | 'korean-hanja-formal'    // Korean Hanja formal
  | 'ethiopic-numeric'       // Ethiopic numerals

  // Japanese Kana Systems
  | 'hiragana'       // あ, い, う, ...
  | 'hiragana-iroha' // い, ろ, は, ...
  | 'katakana'       // ア, イ, ウ, ...
  | 'katakana-iroha' // イ, ロ, ハ, ...

  // Chinese Cyclic Systems
  | 'cjk-earthly-branch'  // 子, 丑, 寅, ...
  | 'cjk-heavenly-stem'   // 甲, 乙, 丙, ...

  // Custom String Values (for custom markers)
  | `"\\u${string}"`  // Unicode string, e.g., '"★"' for star

  // Custom Counter Styles (via @counter-style)
  | string;          // Custom counter style name, e.g., 'emoji-bullets'