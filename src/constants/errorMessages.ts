import { FORM_VALIDATION_CONSTANTS } from './common';

/**
 * Constants for form error messages
 * @constant
 */
export const FORM_ERROR_MESSAGES = {
    REQUIRED_FIRST_NAME: 'First name is required.',
    REQUIRED_LAST_NAME: 'Last name is required.',
    INVALID_EMAIL: 'Please enter a valid Email.',
    REQUIRED_EMAIL: 'Email is required.',
    REQUIRED_PASSWORD: 'Password is required.',
    REQUIRED_CONFIRM_PASSWORD: 'Confirm Password is required.',
    PASSWORDS_NOT_MATCHING: 'Passwords do not match.',
    PASSWORD_TOO_SHORT: `Password must be at least ${FORM_VALIDATION_CONSTANTS.MIN_PASSWORD_LENGTH} characters long.`,
    INVALID_PHONE_NUMBER: `Please enter a valid ${FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH} digit phone number.`,
    PHONE_NUMBER_TOO_LONG: `Phone number cannot be longer than ${FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH} digits.`,
    PHONE_NUMBER_TOO_SHORT: `Phone number cannot be shorter than ${FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH} digits.`,
    REQUIRED_PHONE_NUMBER: 'Phone number is required.',
} as const;

/**
 * Server error messages
 * @constant
 */
export const SERVER_ERROR_MESSAGES = {
    SOMETHING_WENT_WRONG: 'Something went wrong. Please try again.',
} as const;
