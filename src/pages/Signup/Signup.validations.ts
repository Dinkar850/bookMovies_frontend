import * as yup from 'yup';

import { FORM_ERROR_MESSAGES, FORM_VALIDATION_CONSTANTS } from '@constants';

export const signupSchema = yup.object({
    firstName: yup.string().required(FORM_ERROR_MESSAGES.REQUIRED_FIRST_NAME),
    lastName: yup.string().required(FORM_ERROR_MESSAGES.REQUIRED_LAST_NAME),

    email: yup
        .string()
        .email(FORM_ERROR_MESSAGES.INVALID_EMAIL)
        .required(FORM_ERROR_MESSAGES.REQUIRED_EMAIL),

    phoneNumber: yup
        .string()
        .max(
            FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH,
            FORM_ERROR_MESSAGES.PHONE_NUMBER_TOO_LONG,
        )
        .min(
            FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH,
            FORM_ERROR_MESSAGES.PHONE_NUMBER_TOO_SHORT,
        )
        .matches(/^\d+$/, FORM_ERROR_MESSAGES.INVALID_PHONE_NUMBER)
        .required(FORM_ERROR_MESSAGES.REQUIRED_PHONE_NUMBER),

    password: yup
        .string()
        .min(
            FORM_VALIDATION_CONSTANTS.MIN_PASSWORD_LENGTH,
            FORM_ERROR_MESSAGES.PASSWORD_TOO_SHORT,
        )
        .required(FORM_ERROR_MESSAGES.REQUIRED_PASSWORD),

    confirmPassword: yup
        .string()
        .oneOf(
            [yup.ref('password')],
            FORM_ERROR_MESSAGES.PASSWORDS_NOT_MATCHING,
        )
        .required(FORM_ERROR_MESSAGES.REQUIRED_CONFIRM_PASSWORD),
});
