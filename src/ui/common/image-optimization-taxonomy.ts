/**
 * Union type for image optimization techniques, derived from MDN CSS properties (image-rendering, object-fit, loading attribute)
 * and best practices for web performance. Used in `AtomicImgProps.optimization` for type-safe, AST-enabled image styling.
 * Supports Trakfox use cases like GEO-optimized pages (responsive loading) and social posts (thumbnails with crisp rendering).
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#attr-loading
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_images
 */
export type ImageOptimizationTaxonomy =
  // Loading Strategies (from <img loading> attribute)
  | 'eager'      // Load immediately (default)
  | 'lazy'       // Defer loading until near viewport (performance boost)

  // Rendering Quality (from image-rendering)
  | 'auto'       // Browser default (balance quality/speed)
  | 'smooth'     // High-quality scaling (anti-aliased, default for images)
  | 'pixelated'  // Nearest-neighbor scaling (pixel art, no anti-aliasing)
  | 'crisp-edges' // Crisp edges without smoothing (icons, diagrams)
  | 'high-quality' // Prefer quality over speed (experimental, CSS Images module)

  // Object Fit (from object-fit for responsive sizing)
  | 'fill'       // Stretch to fill (may distort)
  | 'contain'    // Fit within container (letterbox, preserves aspect ratio)
  | 'cover'      // Cover container (crop, preserves aspect ratio)
  | 'none'       // No scaling (may overflow)
  | 'scale-down' // Scale down if larger than container, otherwise none

  // Format Optimization (best practices from MDN/CSS Images)
  | 'webp'       // WebP format (lossy/lossless, efficient)
  | 'avif'       // AVIF format (superior compression, modern)
  | 'jpeg'       // JPEG (lossy, good for photos)
  | 'png'        // PNG (lossless, good for graphics)
  | 'svg'        // SVG (vector, scalable without loss)

  // Resolution & Density (from image-resolution, DPR support)
  | '1x'         // Standard resolution (1 device pixel per CSS px)
  | '2x'         // High DPI (2 device pixels per CSS px)
  | '3x'         // Ultra-high DPI (3 device pixels per CSS px)

  // Custom/Progressive (MDN best practices)
  | 'progressive' // Progressive loading (show low-res first, refine)
  | 'responsive'  // Responsive via srcset/sizes (media queries)
  | 'none'        // No optimization (raw image)
  | string;       // Custom (e.g., 'custom-avif-2x')