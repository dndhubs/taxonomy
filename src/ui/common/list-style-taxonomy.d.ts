/**
 * Union type for all valid CSS `list-style-type` values, derived from MDN and CSS Lists and Counters Module Level 3.
 * Supports unordered (`<ul>`) and ordered (`<ol>`) lists, including symbols, numbering systems, alphabetic systems,
 * international styles, custom strings, and counter styles. Used in `AtomicUlProps` and `AtomicOlProps` for type-safe styling.
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type
 * @see https://www.w3.org/TR/css-lists-3/
 */
export type ListStyleTypeTaxonomy = 'disc' | 'circle' | 'square' | 'none' | 'decimal' | 'decimal-leading-zero' | 'lower-alpha' | 'upper-alpha' | 'lower-roman' | 'upper-roman' | 'lower-greek' | 'armenian' | 'georgian' | 'hebrew' | 'cjk-decimal' | 'trad-chinese-informal' | 'trad-chinese-formal' | 'simplified-chinese-informal' | 'simplified-chinese-formal' | 'japanese-informal' | 'japanese-formal' | 'korean-hangul-formal' | 'korean-hanja-informal' | 'korean-hanja-formal' | 'ethiopic-numeric' | 'hiragana' | 'hiragana-iroha' | 'katakana' | 'katakana-iroha' | 'cjk-earthly-branch' | 'cjk-heavenly-stem' | `"\\u${string}"` | string;
