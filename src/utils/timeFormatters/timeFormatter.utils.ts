import { LOCALE } from '@constants';

import { TIME_FORMATTER_OPTIONS } from './timeFormatter.options';

/**
 * Formats time duration to readable format
 *
 * @param time String of time received from backend(eg. 02:30:00)
 * @returns String with formatted time(eg. 2h 30min)
 */
export const durationFormatter = (time: string) => {
    if (!time) return '';

    const [hours = 0, minutes = 0] = time.split(':').map(Number);

    const parts: string[] = [];
    if (hours) parts.push(`${hours}h`);
    if (minutes) parts.push(`${minutes}min`);

    return parts.join(' ');
};

/**
 * Formats ISO datetime string to readable time
 *
 * @param datetime ISO datetime string (eg. 2026-04-09T08:00:00Z)
 * @returns Formatted time (eg. 8:00 AM)
 */
export const timeFormatter = (
    datetime: string,
    options: Intl.DateTimeFormatOptions = TIME_FORMATTER_OPTIONS,
    locale: Intl.LocalesArgument = LOCALE.DEFAULT,
): string => {
    if (!datetime) return '';

    return new Intl.DateTimeFormat(locale, options).format(new Date(datetime));
};
