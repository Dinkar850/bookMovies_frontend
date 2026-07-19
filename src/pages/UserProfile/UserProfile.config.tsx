import { Person, Phone } from '@mui/icons-material';

import type { FormConfig } from '@components';
import type { User } from '@types';

import { userProfileSchema } from './UserProfile.validations';

export const userProfileKeyMap: Record<string, keyof User> = {
    first_name: 'firstName',
    last_name: 'lastName',
    phone_number: 'phoneNumber',
};

export const userProfileConfig = (
    user: User,
    classes: Record<string, string>,
): FormConfig<User> => ({
    fields: [
        {
            name: 'profileImage',
            label: 'Profile Photo',
            type: 'file',
            uploadText: 'Upload profile photo',
            accept: 'image/png, image/jpeg, image/webp',
            inputClassName: classes.uploadButton,
            autocomplete: 'off',
        },
        {
            name: 'firstName',
            label: 'First Name *',
            type: 'text',
            startIcon: <Person />,
            autocomplete: 'given-name',
        },
        {
            name: 'lastName',
            label: 'Last Name',
            type: 'text',
            startIcon: <Person />,
            autocomplete: 'family-name',
        },
        {
            name: 'phoneNumber',
            label: 'Phone Number *',
            type: 'number',
            startIcon: <Phone />,
            autocomplete: 'tel-national',
        },
    ],
    validationSchema: userProfileSchema,
    submitLabel: 'Save Changes',

    defaultValues: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        profileImage: undefined,
    },
});
