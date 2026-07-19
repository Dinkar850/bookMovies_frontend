import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { LoginForm, SignupForm } from '@pages';
import { baseApi } from '@services';
import { clearToken, setToken } from '@slice';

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
            invalidatesTags: ['User'],

            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(setToken(data.access));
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

            invalidatesTags: ['User'],

            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    dispatch(setToken(data.access));
                } catch {
                    // Error is surfaced via the mutation hook's error/isError state
                }
            },
        }),

        /**
         * POST /auth/logout/
         * Logs out user
         */
        logout: builder.mutation<void, void>({
            query: () => ({
                url: BACKEND_ROUTES.LOGOUT,
                method: HTTP_METHODS.POST,
            }),
            invalidatesTags: ['User'],

            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                } finally {
                    dispatch(clearToken());
                    dispatch(baseApi.util.resetApiState());
                }
            },
        }),
    }),

    overrideExisting: false,
});

export const { useLoginMutation, useSignupMutation, useLogoutMutation } =
    authApi;
