import { ASCII_CODES, TOTAL_ALPHABETS } from './rowLabelGenerator.constants';

/**
 * Converts a 1-based row number to alphabetic seat row label.
 *
 * Examples:
 * 1  -> A
 * 26 -> Z
 * 27 -> AA
 * 28 -> AB
 */
export const generateSeatRowLabel = (rowNumber: number): string => {
    if (rowNumber <= 0) return '';

    let label = '';
    let n = rowNumber;

    while (n > 0) {
        n--;
        label =
            String.fromCharCode(
                ASCII_CODES.UPPERCASE_A + (n % TOTAL_ALPHABETS),
            ) + label;
        n = Math.floor(n / TOTAL_ALPHABETS);
    }

    return label;
};
