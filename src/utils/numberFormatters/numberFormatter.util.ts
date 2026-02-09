import { CURRENCY, LOCALE } from '@constants';

import { NUMBER_FORMATTER_OPTIONS } from './numberFormatter.options';

/**
 * Maps locales to their default currency.
 * Extend this map as needed.
 */
const LOCALE_CURRENCY_MAP: Record<string, string> = {
    [LOCALE.US]: CURRENCY.US,
    [LOCALE.IN]: CURRENCY.IN,
};

/**
 * Formats a number as compact form, `1000 -> 1K`, adds currency if currency is passed
 * Currency is inferred from the locale by default
 *
 * @param value Numeric value to format
 * @param currency Whether to format as currency (currency code is inferred from locale)
 * @param options Intl.NumberFormat options (compact by default)
 * @param locale Locale used for formatting (defaults to DEFAULT_LOCALE)
 *
 */
export const numberFormatter = (
    value: number,
    currency?: boolean,
    options: Intl.NumberFormatOptions = NUMBER_FORMATTER_OPTIONS,
    locale: Intl.LocalesArgument = LOCALE.DEFAULT,
): string =>
    new Intl.NumberFormat(locale, {
        ...options,
        ...(currency && {
            style: 'currency',
            currency: LOCALE_CURRENCY_MAP[String(locale)] ?? CURRENCY.DEFAULT,
        }),
    }).format(value);
