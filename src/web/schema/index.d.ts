
/* -------------------------
   Utilities for consumers
   ------------------------- */

/**
 * Normalize schema `type` and `nullable` to a canonical form:
 * - if `nullable: true` and `type` present -> ensure "null" included in `type` array
 * - returns a shallow copy to avoid mutating original
 */
export function normalizeSchemaType(schema: JSONSchema): JSONSchema {
  const out: JSONSchema = { ...schema };
  const t = schema.type;
  const nullable = schema.nullable === true;

  if (nullable) {
    if (!t) {
      out.type = ["null"];
    } else if (Array.isArray(t)) {
      if (!t.includes("null")) out.type = [...t, "null"];
    } else {
      out.type = t === "null" ? "null" : [t, "null"];
    }
  }
  return out;
}

/* -------------------------
   Format registry for validatr
   ------------------------- */

/**
 * Format validator signature: accepts an input value and returns boolean (valid/invalid)
 * or a Promise<boolean> for async checks.
 */
export type FormatValidator = (value: unknown) => boolean | Promise<boolean>;

export class FormatRegistry {
  private validators = new Map<string, FormatValidator>();

  /**
   * Register or replace a format validator.
   */
  register(name: string, validator: FormatValidator): void {
    if (!name || typeof name !== "string") {
      throw new TypeError("format name must be a non-empty string");
    }
    this.validators.set(name, validator);
  }

  /**
   * Unregister a format.
   */
  unregister(name: string): boolean {
    return this.validators.delete(name);
  }

  /**
   * Test whether a format exists.
   */
  has(name: string): boolean {
    return this.validators.has(name);
  }

  /**
   * Validate a value against a registered format.
   * If the format is not registered, returns `undefined` (meaning "not handled here").
   * If the validator returns a Promise, this method returns the Promise<boolean>.
   */
  validate(name: string, value: unknown): boolean | Promise<boolean> | undefined {
    const v = this.validators.get(name);
    if (!v) return undefined;
    try {
      return v(value);
    } catch (err) {
      // synchronous validator threw -> treat as invalid
      return false;
    }
  }

  /**
   * List registered formats.
   */
  list(): string[] {
    return Array.from(this.validators.keys());
  }
}

/* -------------------------
   Built-in format validators
   (conservative/simple implementations)
   ------------------------- */

const isIntegerString = (s: string) => /^-?\d+$/.test(s);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidRegex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const ipv4Regex =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const ipv6Regex =
  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::1)$/; // simplified (not exhaustive)

// numeric bounds used for int32/int64 checks
const INT32_MIN = -2147483648;
const INT32_MAX = 2147483647;
// safe int range used for int64 check in JS (note: JS cannot represent all int64 precisely)
const INT64_MIN = Number.MIN_SAFE_INTEGER;
const INT64_MAX = Number.MAX_SAFE_INTEGER;

export const formatRegistry = new FormatRegistry();

/* Register common formats */

// date-time (ISO 8601) -> rely on Date.parse (accepts many ISO variants)
formatRegistry.register("date-time", (v) => {
  if (typeof v !== "string") return false;
  const t = Date.parse(v);
  return !Number.isNaN(t);
});

formatRegistry.register("date", (v) => {
  if (typeof v !== "string") return false;
  // YYYY-MM-DD basic check
  return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
});

formatRegistry.register("time", (v) => {
  if (typeof v !== "string") return false;
  // HH:MM(:SS(.sss)) basic check
  return /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d(?:\.\d+)?)?$/.test(v);
});

formatRegistry.register("email", (v) => (typeof v === "string" ? emailRegex.test(v) : false));

formatRegistry.register("uuid", (v) => (typeof v === "string" ? uuidRegex.test(v) : false));

formatRegistry.register("uri", (v) => {
  if (typeof v !== "string") return false;
  try {
    // URL will throw for invalid absolute URLs; allow relative URIs by lenient check
    // First try native URL; if it fails, fallback to a looser pattern
    // This keeps behavior interoperable across environments.
    // eslint-disable-next-line no-new
    new URL(v);
    return true;
  } catch {
    // allow relative-ish URIs: path or query
    return /^\/|^[^ :\/?#]+\.[^ ]+/.test(v);
  }
});

formatRegistry.register("ipv4", (v) => (typeof v === "string" ? ipv4Regex.test(v) : false));
formatRegistry.register("ipv6", (v) => (typeof v === "string" ? ipv6Regex.test(v) : false));
formatRegistry.register("binary", (v) => typeof v === "string"); // opaque: handled via contentMediaType
formatRegistry.register("byte", (v) => (typeof v === "string" ? base64Regex.test(v) : false));

// numeric formats
formatRegistry.register("int32", (v) => {
  if (typeof v === "number") {
    return Number.isInteger(v) && v >= INT32_MIN && v <= INT32_MAX;
  }
  if (typeof v === "string" && isIntegerString(v)) {
    const n = Number(v);
    return n >= INT32_MIN && n <= INT32_MAX;
  }
  return false;
});

formatRegistry.register("int64", (v) => {
  if (typeof v === "number") {
    return Number.isInteger(v) && v >= INT64_MIN && v <= INT64_MAX;
  }
  if (typeof v === "string" && isIntegerString(v)) {
    const n = Number(v);
    return n >= INT64_MIN && n <= INT64_MAX;
  }
  return false;
});

formatRegistry.register("float", (v) => typeof v === "number" || (typeof v === "string" && !Number.isNaN(Number(v))));
formatRegistry.register("double", formatRegistry.validate.bind(formatRegistry, "float"));

/* -------------------------
   Helper facade - convenience
   ------------------------- */

/**
 * Validate a value against a format name.
 * - Returns true/false for synchronous validators.
 * - Returns a Promise<boolean> for async validators.
 * - Throws if the format is not registered (use `has` to check first).
 */
export function validateFormat(name: string, value: unknown): boolean | Promise<boolean> {
  const result = formatRegistry.validate(name, value);
  if (result === undefined) {
    throw new Error(`Format "${name}" is not registered in formatRegistry.`);
  }
  return result;
}

/**
 * Try-validate but return undefined if format is unknown.
 */
export function tryValidateFormat(name: string, value: unknown): boolean | Promise<boolean> | undefined {
  return formatRegistry.validate(name, value);
}

/* -------------------------
   Exports
   ------------------------- */

export default {
  JSONSchemaTypeName,
  JSONSchemaType,
  JSONSchema,
  _JSONSchema,
  normalizeSchemaType,
  formatRegistry,
  validateFormat,
  tryValidateFormat,
};
