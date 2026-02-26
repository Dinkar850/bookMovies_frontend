import * as yup from 'yup';

import { FORM_ERROR_MESSAGES, FORM_VALIDATION_CONSTANTS } from '@constants';

export const userProfileSchema = yup.object({
    firstName: yup.string().required(FORM_ERROR_MESSAGES.REQUIRED_FIRST_NAME),

    lastName: yup.string().required(FORM_ERROR_MESSAGES.REQUIRED_LAST_NAME),

    phoneNumber: yup
        .string()
        .min(
            FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH,
            FORM_ERROR_MESSAGES.PHONE_NUMBER_TOO_SHORT,
        )
        .max(
            FORM_VALIDATION_CONSTANTS.PHONE_NUMBER_LENGTH,
            FORM_ERROR_MESSAGES.PHONE_NUMBER_TOO_LONG,
        )
        .matches(/^\d+$/, FORM_ERROR_MESSAGES.INVALID_PHONE_NUMBER)
        .required(FORM_ERROR_MESSAGES.REQUIRED_PHONE_NUMBER),
});
