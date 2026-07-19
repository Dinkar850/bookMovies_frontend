import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { NamedEntity } from '@types';

export const coreApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCities: builder.query<NamedEntity[], void>({
            query: () => ({
                url: BACKEND_ROUTES.CITIES,
            }),
            providesTags: ['City'],
        }),

        getGenres: builder.query<NamedEntity[], void>({
            query: () => ({
                url: BACKEND_ROUTES.GENRES,
            }),
            providesTags: ['Genre'],
        }),

        getLanguages: builder.query<NamedEntity[], void>({
            query: () => ({
                url: BACKEND_ROUTES.LANGUAGES,
            }),
            providesTags: ['Language'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetCitiesQuery, useGetGenresQuery, useGetLanguagesQuery } =
    coreApi;
