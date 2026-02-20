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
    }),

    overrideExisting: false,
});

export const { useGetUserQuery } = userApi;
