import * as yup from 'yup';

import { FORM_ERROR_MESSAGES } from '@constants';

export const loginSchema = yup.object({
    email: yup
        .string()
        .email(FORM_ERROR_MESSAGES.INVALID_EMAIL)
        .required(FORM_ERROR_MESSAGES.REQUIRED_EMAIL),

    password: yup.string().required(FORM_ERROR_MESSAGES.REQUIRED_PASSWORD),
});
