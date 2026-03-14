/**
 * Union type for image optimization techniques, derived from MDN CSS properties (image-rendering, object-fit, loading attribute)
 * and best practices for web performance. Used in `AtomicImgProps.optimization` for type-safe, AST-enabled image styling.
 * Supports Trakfox use cases like GEO-optimized pages (responsive loading) and social posts (thumbnails with crisp rendering).
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#attr-loading
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_images
 */
export type ImageOptimizationTaxonomy = 'eager' | 'lazy' | 'auto' | 'smooth' | 'pixelated' | 'crisp-edges' | 'high-quality' | 'fill' | 'contain' | 'cover' | 'none' | 'scale-down' | 'webp' | 'avif' | 'jpeg' | 'png' | 'svg' | '1x' | '2x' | '3x' | 'progressive' | 'responsive' | 'none' | string;
