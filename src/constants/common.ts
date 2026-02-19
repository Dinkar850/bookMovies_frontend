/**
 * Locales constants
 * @constant
 */
export const LOCALE = {
    DEFAULT: 'en-US',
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
