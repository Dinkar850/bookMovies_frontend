import * as yup from 'yup';

import { Email, Person, Phone } from '@mui/icons-material';

import { FormConfig, FormField } from '@components';

import { VALIDATION_CONSTANTS } from './Signup.constants';
import type { SignupForm } from './Signup.types';

export const signupKeyMap: Record<string, keyof SignupForm> = {
    first_name: 'firstName',
    last_name: 'lastName',
    phone_number: 'phoneNumber',
};

const schema = yup.object({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    email: yup.string().email().required(),
    phoneNumber: yup
        .string()
        .max(
            VALIDATION_CONSTANTS.MAX_PHONE_NUMBER_LENGTH,
            'Phone number is too long',
        )
        .matches(/^\d+$/, 'Phone number must contain only digits')
        .required(),
    password: yup
        .string()
        .min(VALIDATION_CONSTANTS.MIN_PASSWORD_LENGTH)
        .required(),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'Passwords must match')
        .required(),
});

const signupFormFields = [
    {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        placeholderText: 'James',
        startIcon: <Person />,
        autocomplete: 'given-name',
    },
    {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        placeholderText: 'Arthur',
        startIcon: <Person />,
        autocomplete: 'family-name',
    },
    {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholderText: 'jamesarthur@gmail.com',
        startIcon: <Email />,
        autocomplete: 'email',
    },
    {
        name: 'phoneNumber',
        label: 'Phone Number',
        type: 'text',
        placeholderText: '9999999999',
        startIcon: <Phone />,
        autocomplete: 'tel-national',
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'new-password',
    },
    {
        name: 'confirmPassword',
        label: 'Confirm Password',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'new-password',
    },
] satisfies FormField<SignupForm>[];

export const signupConfig = {
    fields: signupFormFields,
    validationSchema: schema,
    submitLabel: 'Create Account',

    defaultValues: {
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        phoneNumber: '',
        confirmPassword: '',
    },
} satisfies FormConfig<SignupForm>;
