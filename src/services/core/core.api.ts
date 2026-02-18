import { BACKEND_ROUTES, HTTP_METHODS } from '@constants';
import { baseApi } from '@services';
import { CoreResponse } from '@types';

export const coreApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCities: builder.query<CoreResponse[], void>({
            query: () => ({
                url: BACKEND_ROUTES.CITIES,
                method: HTTP_METHODS.GET,
            }),
            providesTags: ['City'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetCitiesQuery } = coreApi;
