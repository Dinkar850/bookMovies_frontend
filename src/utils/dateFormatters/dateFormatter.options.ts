/**
 * Date formatting options.
 * - Displays day as a 2-digit number.
 * - Displays month as an abbreviated (3-letter) string.
 * - Displays the full year as a 4-digit number.
 */
export const DATE_FORMATTER_OPTIONS = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
} satisfies Intl.DateTimeFormatOptions;

/**
 * Date formatting options without year
 * - Displays day as a 2-digit number.
 * - Displays month as an abbreviated (3-letter) string.
 */
export const DATE_FORMATTER_OPTIONS_NO_YEAR = {
    day: '2-digit',
    month: 'short',
} satisfies Intl.DateTimeFormatOptions;
