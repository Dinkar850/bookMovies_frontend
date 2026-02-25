import dayjs from 'dayjs';

/**
 * Locales constants
 * @constant
 */
export const LOCALE = {
    DEFAULT: 'en-IN',
    IN: 'en-IN',
    US: 'en-US',
    UK: 'en-GB',
} as const;

/**
 * Currency constants
 * @constant
 */
export const CURRENCY = {
    DEFAULT: 'USD',
    IN: 'INR',
    US: 'USD',
} as const;

/**
 * Formats for dates
 * @constant
 */
export const DATE_FORMATS = {
    YYYY_MM_DD: 'YYYY-MM-DD',
} as const;

/**
 * Http Status codes
 * @constant
 */
export const STATUS_CODES = {
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
    UNAUTHORIZED: 401,
} as const;

/**
 * Http Methods
 * @constant
 */
export const HTTP_METHODS = {
    POST: 'POST',
    GET: 'GET',
    PATCH: 'PATCH',
    DELETE: 'DELETE',
} as const;

/**
 * Form validation constants
 * @constants
 */
export const FORM_VALIDATION_CONSTANTS = {
    MIN_PASSWORD_LENGTH: 8,
    PHONE_NUMBER_LENGTH: 10,
} as const;

/**
 * Constant for today's date with this format
 * @constants
 */
export const TODAY = dayjs().format();

/**
 * ASCII Codes
 * @constants
 */
export const ASCII_CODES = {
    UPPERCASE_A: 65,
} as const;

/**
 * Number of letters in alphabets
 * @constant
 */
export const TOTAL_ALPHABETS = 26;
