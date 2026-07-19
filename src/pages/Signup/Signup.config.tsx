import { Email, Person, Phone } from '@mui/icons-material';

import { FormConfig, FormField } from '@components';

import type { SignupForm } from './Signup.types';
import { signupSchema } from './Signup.validations';

export const signupKeyMap: Record<string, keyof SignupForm> = {
    first_name: 'firstName',
    last_name: 'lastName',
    phone_number: 'phoneNumber',
};

const signupFormFields = [
    {
        name: 'firstName',
        label: 'First Name *',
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
        label: 'Email *',
        type: 'email',
        placeholderText: 'jamesarthur@gmail.com',
        startIcon: <Email />,
        autocomplete: 'email',
    },
    {
        name: 'phoneNumber',
        label: 'Phone Number *',
        type: 'number',
        placeholderText: '9999999999',
        startIcon: <Phone />,
        autocomplete: 'tel-national',
    },
    {
        name: 'password',
        label: 'Password *',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'new-password',
    },
    {
        name: 'confirmPassword',
        label: 'Confirm Password *',
        type: 'password',
        placeholderText: '********',
        autocomplete: 'new-password',
    },
] satisfies FormField<SignupForm>[];

export const signupConfig = {
    fields: signupFormFields,
    validationSchema: signupSchema,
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
