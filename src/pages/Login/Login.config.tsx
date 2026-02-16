import * as yup from 'yup';

import { Email } from '@mui/icons-material';

import { FormConfig, FormField } from '@components';

import type { LoginForm } from './Login.types';

const schema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().required(),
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
        autocomplete: 'current-password',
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
