import * as yup from 'yup';

import { Email } from '@mui/icons-material';

import { FormConfig, FormField } from '@components';

import { VALIDATION_CONSTANTS } from './Login.constants';
import type { LoginForm } from './Login.types';

const schema = yup.object({
    email: yup.string().email().required(),
    password: yup
        .string()
        .min(VALIDATION_CONSTANTS.MIN_PASSWORD_LENGTH)
        .required(),
});

const loginFormFields = [
    {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholderText: 'jamesarthur@gmail.com',
        startIcon: <Email />,
        autocomplete: 'email',
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'new-password',
    },
] satisfies FormField<LoginForm>[];

export const loginConfig = {
    fields: loginFormFields,
    validationSchema: schema,
    submitLabel: 'Sign In',

    defaultValues: {
        email: '',
        password: '',
    },
} satisfies FormConfig<LoginForm>;
