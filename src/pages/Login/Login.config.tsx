// import * as yup from 'yup';

import { Email } from '@mui/icons-material';

import { FormConfig, FormField } from '@components';

import type { LoginForm } from './Login.types';
import { loginSchema } from './Login.validations';

const loginFormFields = [
    {
        name: 'email',
        label: 'Email *',
        type: 'email',
        placeholderText: 'jamesarthur@gmail.com',
        startIcon: <Email />,
        autocomplete: 'email',
    },
    {
        name: 'password',
        label: 'Password *',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'current-password',
    },
] satisfies FormField<LoginForm>[];

export const loginConfig = {
    fields: loginFormFields,
    validationSchema: loginSchema,
    submitLabel: 'Sign In',

    defaultValues: {
        email: '',
        password: '',
    },
} satisfies FormConfig<LoginForm>;
