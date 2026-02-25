import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { CinemaDetails, PaginatedCinemas } from '@types';

import {
    CinemaDetailsApiItem,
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

        getCinemaById: builder.query<CinemaDetails, number>({
            query: (id) => ({
                url: `${BACKEND_ROUTES.CINEMAS}/${id}/`,
            }),

            transformResponse: (
                response: CinemaDetailsApiItem,
            ): CinemaDetails => ({
                ...response,
                seatsPerRow: response.seats_per_row,
            }),

            providesTags: (_res, _err, id) => [{ type: 'Cinema', id }],
        }),
    }),
    overrideExisting: false,
});

export const { useGetCinemasQuery, useGetCinemaByIdQuery } = cinemaApi;
