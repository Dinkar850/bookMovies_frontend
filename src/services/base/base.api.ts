import { Mutex } from 'async-mutex';

import { BACKEND_ROUTES, HTTP_METHODS, STATUS_CODES } from '@constants';
import {
    BaseQueryFn,
    createApi,
    FetchArgs,
    fetchBaseQuery,
    FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { clearToken, setToken } from '@slice';
import { RootState } from '@store';

const mutex = new Mutex();

/**
 * Base query for all rtk requests
 */
const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',

    prepareHeaders: (headers, { getState }) => {
        const state = getState() as RootState;
        const token = state.auth.accessToken;

        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        return headers;
    },
});

/**
 *  Base query with reauth for requests accessing refresh tokens
 */
const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    await mutex.waitForUnlock();

    let result = await baseQuery(args, api, extraOptions);

    // Tries refresh on unauthorized requests (missing or expired access token)
    if (result.error?.status === STATUS_CODES.UNAUTHORIZED) {
        // Initial query triggers refresh and locked for further requests
        if (!mutex.isLocked()) {
            // Returns a function responsible for releasing the locked piece of code
            const release = await mutex.acquire();

            // Locked piece of code starts here
            try {
                const refreshResult = await baseQuery(
                    {
                        url: BACKEND_ROUTES.TOKEN_REFRESH,
                        method: HTTP_METHODS.POST,
                    },
                    api,
                    extraOptions,
                );

                if (refreshResult.data) {
                    const access = (refreshResult.data as { access?: string })
                        .access;

                    if (access) {
                        api.dispatch(setToken(access));
                        result = await baseQuery(args, api, extraOptions);
                    } else {
                        api.dispatch(clearToken());
                    }
                } else {
                    api.dispatch(clearToken());
                }

                // Locked code ends here
            } finally {
                release();
            }
        } else {
            // Waits for unlocking of the already running request
            await mutex.waitForUnlock();

            result = await baseQuery(args, api, extraOptions);
        }
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    endpoints: () => ({}),
    tagTypes: [
        'User',
        'City',
        'Movie',
        'Cinema',
        'Genre',
        'Language',
        'Slot',
        'Booking',
    ],
});
