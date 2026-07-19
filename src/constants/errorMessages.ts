import { FORM_VALIDATION_CONSTANTS } from './common';

/**
 * Form error messages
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

/**
 * Movie error messages
 * @constant
 */
export const MOVIE_ERROR_MESSAGES = {
    NO_MOVIES_FOUND: 'No movies found',
    NO_MOVIE_FOR_CITY_SEARCH_FILTERS:
        'No movies found for the selected city, searched movie or combination of filters. Try changing either to view content.',
    NO_MOVIE_FOR_CITY:
        'No movies found for the selected city. Try selecting a different city to view content.',
};

/**
 * Cinema error messages
 * @constant
 */
export const CINEMA_ERROR_MESSAGES = {
    NO_CINEMAS_FOUND: 'No cinemas found',
    NO_CINEMA_FOR_CITY_SEARCH:
        'No cinemas found for the selected city or searched cinema. Try changing either to view content.',
    NO_CINEMA_FOR_CITY:
        'No cinemas found for the selected city. Try selecting a different city to view content.',
};

/**
 * Slot error messages
 * @constant
 */
export const SLOT_ERROR_MESSAGES = {
    NO_SLOTS_FOUND: 'No slots found',
    NO_SLOT_FOR_DATE_CITY:
        'No slots found for the selected city or date. Try selecting a different city or date to view content.',
};

/**
 * Booking error messages
 */
export const BOOKING_ERROR_MESSAGES = {
    BOOKING_FAILED: 'Booking failed. Please try again.',
    NO_BOOKINGS_FOUND: 'No bookings found',
    NO_BOOKINGS_DESCRIPTION: 'No bookings found for this user',
    CANCELLATION_FAILED: 'Failed to cancel this booking. Try again!',
};
