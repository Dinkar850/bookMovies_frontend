import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { User } from '@types';

import { BackendUser } from './user.types';

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        /**
         * GET /user
         */
        getUser: builder.query<User, void>({
            query: () => BACKEND_ROUTES.USER,
            transformResponse: (response: BackendUser): User => ({
                id: response.id,
                firstName: response.first_name,
                lastName: response.last_name,
                email: response.email,
                phoneNumber: response.phone_number,
                profileImage: response.profile_image,
            }),

            providesTags: ['User'],
        }),

        updateProfile: builder.mutation<void, User>({
            query: ({ firstName, lastName, phoneNumber, profileImage }) => {
                const formData = new FormData();

                formData.append('first_name', firstName);
                formData.append('last_name', lastName);
                formData.append('phone_number', phoneNumber);

                if (profileImage) {
                    formData.append('profile_image', profileImage);
                }

                return {
                    url: BACKEND_ROUTES.USER,
                    method: 'PATCH',
                    body: formData,
                };
            },
            invalidatesTags: ['User'],
        }),
    }),

    overrideExisting: false,
});

export const { useGetUserQuery, useUpdateProfileMutation } = userApi;
