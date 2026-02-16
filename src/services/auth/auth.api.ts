import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { LoginForm, SignupForm } from '@pages';
import { baseApi } from '@services';
import { loginSuccess } from '@slice';

import { MessageTokenResponse } from './auth.types';

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        /**
         * POST /auth/login/
         * Logs in user
         */
        login: builder.mutation<MessageTokenResponse, LoginForm>({
            query: (body) => ({
                url: BACKEND_ROUTES.LOGIN,
                method: HTTP_METHODS.POST,
                body,
            }),

            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(loginSuccess(data.access));
                } catch {
                    // Error is surfaced via the mutation hook's error/isError state
                }
            },
        }),

        /**
         * POST /auth/register/
         * Registers new user
         */
        signup: builder.mutation<MessageTokenResponse, SignupForm>({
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
                } catch {
                    // Error is surfaced via the mutation hook's error/isError state
                }
            },
        }),
    }),

    overrideExisting: false,
});

export const { useLoginMutation, useSignupMutation } = authApi;
