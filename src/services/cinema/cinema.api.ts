import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { PaginatedCinemas } from '@types';

import {
    CinemaListApiItem,
    CinemaQueryParamTypes,
    PaginatedCinemaApiResponse,
} from './cinema.types';

export const cinemaApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCinemas: builder.query<PaginatedCinemas, CinemaQueryParamTypes>({
            query: ({ cursor, cityId, search }) => ({
                url: BACKEND_ROUTES.CINEMAS,
                params: {
                    ...(cursor ? { cursor } : {}),
                    ...(search ? { search } : {}),
                    ...(cityId ? { city_id: cityId } : {}),
                },
            }),

            transformResponse: (
                response: PaginatedCinemaApiResponse,
            ): PaginatedCinemas => {
                const nextCursor = response.next
                    ? new URL(response.next).searchParams.get('cursor')
                    : null;

                return {
                    cinemas: response.results,
                    nextCursor,
                };
            },

            providesTags: ['Cinema'],
        }),

        getCinemaById: builder.query<CinemaListApiItem, number>({
            query: (id) => ({
                url: `${BACKEND_ROUTES.CINEMAS}/${id}/`,
            }),

            providesTags: ['Cinema'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetCinemasQuery, useGetCinemaByIdQuery } = cinemaApi;
