import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { baseApi } from '@services';
import { loginSuccess } from '@slice';

import { SignupForm, SignupResponse } from './Signup.types';

export const signupApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        /**
         * POST /auth/register/
         * Creates a new user account
         */
        signup: builder.mutation<SignupResponse, SignupForm>({
            query: (body) => ({
                url: BACKEND_ROUTES.SIGNUP,
                method: HTTP_METHODS.POST,
                body: {
                    first_name: body.firstName,
                    last_name: body.lastName,
                    email: body.email,
                    password: body.password,
                    phone_number: body.phoneNumber,
                },
            }),
            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(loginSuccess(data.access));
                } catch {}
            },
        }),
    }),

    overrideExisting: false,
});

export const { useSignupMutation } = signupApi;
