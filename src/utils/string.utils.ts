/**
 * Capitalizes first letter of passed string
 *
 * @param value String to be capitalized
 * @returns String with first letter capitalized
 */
export const capitalizeFirstLetter = (value?: string): string => {
    if (!value || typeof value !== 'string') return '';

    return value[0]?.toUpperCase() + value.slice(1);
};
