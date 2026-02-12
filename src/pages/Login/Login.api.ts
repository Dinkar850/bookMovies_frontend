import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { baseApi } from '@services';
import { loginSuccess } from '@slice';

import { LoginForm, LoginResponse } from './Login.types';

export const loginApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        /**
         * POST /auth/login/
         * Logs in user
         */
        login: builder.mutation<LoginResponse, LoginForm>({
            query: (body) => ({
                url: BACKEND_ROUTES.LOGIN,
                method: HTTP_METHODS.POST,
                body,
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

export const { useLoginMutation } = loginApi;
