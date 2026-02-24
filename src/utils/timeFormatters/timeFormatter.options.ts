/**
 * Default time formatting options
 *
 * - 12 hour format
 * - Shows hour and minute
 */
export const TIME_FORMATTER_OPTIONS = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
} satisfies Intl.DateTimeFormatOptions;
