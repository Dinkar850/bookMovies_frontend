import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { baseApi } from '@services';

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
        }),
    }),

    overrideExisting: false,
});

export const { useLoginMutation } = loginApi;
