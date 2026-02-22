/**
 * Capitalizes first letter of passed string
 *
 * @param value String to be capitalized
 * @returns String with first letter capitalized
 */
export const capitalizeFirstLetter = (value?: string | null): string => {
    if (!value) return '';

    return value.charAt(0).toUpperCase() + value.slice(1);
};
