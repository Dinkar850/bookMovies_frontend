/**
 * Default number formatting options
 *
 * - Uses compact notation (e.g. $1.2K, ₹3.4M)
 * - Shows up to 1 decimal place
 */
export const NUMBER_FORMATTER_OPTIONS = {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 2,
} satisfies Intl.NumberFormatOptions;

/**
 * Expanded number formatting options
 *
 * - Uses standard notation, no decimals
 */
export const EXPANDED_FORMATTER_OPTIONS = {
    notation: 'standard',
    maximumFractionDigits: 0,
    useGrouping: false,
} satisfies Intl.NumberFormatOptions;
