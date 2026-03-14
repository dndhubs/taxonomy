export type MediaFormatTaxonomy = CoreMediaFormat | CustomMediaFormat;
export type CustomMediaFormat = string & { __ipType?: 'CustomMediaFormat' };

export type CoreMediaFormat =
  // Image
  | 'jpeg' | 'jpg' | 'png' | 'gif' | 'bmp' | 'webp' | 'svg' | 'tiff' | 'ico'
  // Video
  | 'mp4' | 'webm' | 'avi' | 'mov' | 'mkv' | 'flv' | 'wmv'
  // Audio
  | 'mp3' | 'wav' | 'ogg' | 'aac' | 'flac' | 'm4a'
  // Documents
  | 'pdf' | 'doc' | 'docx' | 'odt' | 'rtf' | 'txt' | 'markdown'
  // Data
  | 'xls' | 'xlsx' | 'csv' | 'json' | 'xml' | 'yaml'
  // Runtime (added for browser APIs)
  | 'webaudio' | 'webcodecs' | 'mediacapture' | 'mediastream' | 'mediasource';