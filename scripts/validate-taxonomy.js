#!/usr/bin/env node
// validate-taxonomy.mjs
// DNDHUB DOMSpec Taxonomy Validator
// Validates taxonomy modifications — run as: node scripts/validate-taxonomy.mjs
// Converted from CJS (require/module.exports) to ESM (import/export)

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, basename } from 'node:path';

// ─── Core taxonomy definition ──────────────────────────────────────────────

const CORE_TAXONOMY = ['ui', 'content', 'geospatial', 'financial', 'healthcare'];

// ─── Validation rules ──────────────────────────────────────────────────────

const TAXONOMY_RULES = {
  naming:    /^[a-z][a-z0-9-]*$/,
  maxLength: 30,
  reserved:  ['admin', 'system', 'internal', 'private', 'public'],
};

// ─── Terminal colors ───────────────────────────────────────────────────────

const colors = {
  red:    '\x1b[31m',
  green:  '\x1b[32m',
  yellow: '\x1b[33m',
  blue:   '\x1b[34m',
  reset:  '\x1b[0m',
};

// ─── Validation state ──────────────────────────────────────────────────────

/** @type {string[]} */
const errors = [];

/** @type {string[]} */
const warnings = [];

// ─── Logging utilities ─────────────────────────────────────────────────────

/** @param {string} message */
function logError(message) {
  errors.push(message);
  process.stderr.write(`${colors.red}✗ ${message}${colors.reset}\n`);
}

/** @param {string} message */
function logWarning(message) {
  warnings.push(message);
  process.stderr.write(`${colors.yellow}⚠ ${message}${colors.reset}\n`);
}

/** @param {string} message */
function logSuccess(message) {
  process.stdout.write(`${colors.green}✓ ${message}${colors.reset}\n`);
}

/** @param {string} message */
function logInfo(message) {
  process.stdout.write(`${colors.blue}i ${message}${colors.reset}\n`);
}

// ─── Validators ────────────────────────────────────────────────────────────

/**
 * Validate a single taxonomy name against naming rules.
 * @param {string} name
 * @returns {boolean}
 */
function validateTaxonomyName(name) {
  if (!TAXONOMY_RULES.naming.test(name)) {
    logError(
      `Invalid taxonomy name "${name}". Must start with a lowercase letter ` +
      `and contain only lowercase letters, numbers, and hyphens.`
    );
    return false;
  }

  if (name.length > TAXONOMY_RULES.maxLength) {
    logError(
      `Taxonomy name "${name}" exceeds maximum length of ${TAXONOMY_RULES.maxLength} characters.`
    );
    return false;
  }

  if (TAXONOMY_RULES.reserved.includes(name)) {
    logError(`Taxonomy name "${name}" is reserved and cannot be used.`);
    return false;
  }

  return true;
}

/**
 * Recursively walk a directory and collect .ts files whose names include "taxonomy".
 * Skips hidden dirs, node_modules, dist, dev, ref.
 * @param {string} dir
 * @returns {string[]}
 */
function findTaxonomyFiles(dir) {
  /** @type {string[]} */
  const files = [];

  /** @param {string} currentDir */
  function walk(currentDir) {
    const SKIP_DIRS = new Set(['.', 'node_modules', 'dist', 'dev', 'ref', '.git']);
    const entries = readdirSync(currentDir);

    for (const entry of entries) {
      if (entry.startsWith('.')) continue;

      const fullPath = join(currentDir, entry);
      const stat = statSync(fullPath);

      if (stat.isDirectory()) {
        if (!SKIP_DIRS.has(entry)) walk(fullPath);
      } else if (
        stat.isFile() &&
        entry.includes('taxonomy') &&
        (entry.endsWith('.ts') || entry.endsWith('.d.ts'))
      ) {
        files.push(fullPath);
      }
    }
  }

  walk(dir);
  return files;
}

/**
 * Extract taxonomy string literal values from a TypeScript/declaration file.
 * Matches: type XxxTaxonomy = 'a' | 'b' | ...
 * @param {string} content
 * @returns {string[]}
 */
function extractTaxonomies(content) {
  /** @type {string[]} */
  const taxonomies = [];

  const typeMatches = content.matchAll(/type\s+\w*[Tt]axonomy\w*\s*=\s*([^;]+);/g);
  for (const match of typeMatches) {
    const values = match[1]
      .split('|')
      .map((v) => v.trim())
      .filter((v) => v.startsWith("'") || v.startsWith('"'))
      .map((v) => v.slice(1, -1));
    taxonomies.push(...values);
  }

  return [...new Set(taxonomies)];
}

/**
 * Validate a single taxonomy file.
 * @param {string} filePath
 */
function validateFile(filePath) {
  logInfo(`Validating ${relative(process.cwd(), filePath)}`);

  const content = readFileSync(filePath, 'utf8');
  const taxonomies = extractTaxonomies(content);

  if (taxonomies.length === 0) {
    logWarning(`No taxonomy definitions found in ${basename(filePath)}`);
    return;
  }

  // Warn if core taxonomies appear to be partially modified
  const presentCore = taxonomies.filter((t) => CORE_TAXONOMY.includes(t));
  if (presentCore.length > 0 && presentCore.length !== CORE_TAXONOMY.length) {
    logWarning('Core taxonomies detected. Ensure backward compatibility is maintained.');
  }

  // Validate custom (non-core) taxonomy names
  const customTaxonomies = taxonomies.filter((t) => !CORE_TAXONOMY.includes(t));
  for (const taxonomy of customTaxonomies) {
    validateTaxonomyName(taxonomy);
  }

  // Warn if custom taxonomies lack JSDoc
  if (!content.includes('/**') && customTaxonomies.length > 0) {
    logWarning(
      `Custom taxonomies in ${basename(filePath)} should include JSDoc documentation ` +
      `with @see links (schema-generation-rules.md).`
    );
  }

  logSuccess(`Found ${taxonomies.length} taxonomies (${customTaxonomies.length} custom)`);
}

/**
 * Check for expected structural files.
 */
function validateStructure() {
  const requiredFiles = [
    'src/index.d.ts',
    'src/index.ts',
  ];

  for (const file of requiredFiles) {
    if (!existsSync(file)) {
      logWarning(
        `Expected file "${file}" not found. This may be intentional if the structure differs.`
      );
    }
  }
}

// ─── Main ──────────────────────────────────────────────────────────────────

function main() {
  process.stdout.write('🔍 DNDHUB DOMSpec Taxonomy Validator\n\n');

  validateStructure();

  const srcDir = join(process.cwd(), 'src');
  if (existsSync(srcDir)) {
    const files = findTaxonomyFiles(srcDir);

    if (files.length === 0) {
      logWarning('No taxonomy files found in src directory.');
    } else {
      logInfo(`Found ${files.length} taxonomy file(s)\n`);
      files.forEach(validateFile);
    }
  } else {
    logInfo('No src directory found. Skipping TypeScript validation.');
  }

  // ── Summary ──────────────────────────────────────────────────────────────
  process.stdout.write('\n📊 Validation Summary\n');
  logSuccess('Validations passed');

  if (warnings.length > 0) {
    process.stdout.write(`${colors.yellow}⚠ ${warnings.length} warning(s)${colors.reset}\n`);
  }

  if (errors.length > 0) {
    process.stdout.write(`${colors.red}✗ ${errors.length} error(s)${colors.reset}\n`);
    process.exit(1);
  }

  process.stdout.write('\n✨ Taxonomy validation completed successfully!\n');
}

main();