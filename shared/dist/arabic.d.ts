/**
 * Arabic text normalization utilities for accurate instant search (FR-SUP-03).
 * Normalizes Alef variants, Teh Marbuta, Alef Maksura, diacritics (Tashkeel), and Tatweel.
 */
export declare function normalizeArabic(input: string): string;
export declare function tokenizeArabicQuery(query: string): string[];
export declare function matchesAllTokens(haystack: string, tokens: string[]): boolean;
