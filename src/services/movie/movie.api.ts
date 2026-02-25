import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { MovieDetails, PaginatedMovies } from '@types';

import {
    MovieDetailsApiItem,
    MovieQueryParamTypes,
    PaginatedMovieApiResponse,
} from './movie.types';

export const movieApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMovies: builder.query<PaginatedMovies, MovieQueryParamTypes>({
            query: ({
                cursor,
                search,
                cityId,
                genre,
                language,
                releaseDate,
            }) => ({
                url: `${BACKEND_ROUTES.MOVIES}/`,
                params: {
                    ...(cursor ? { cursor } : {}),
                    ...(search ? { search } : {}),
                    ...(cityId ? { city_id: cityId } : {}),
                    ...(releaseDate?.[0] && {
                        release_date: releaseDate[0],
                    }),
                    ...(genre?.length ? { genre_id: genre.join(',') } : {}),
                    ...(language?.length
                        ? { language_id: language.join(',') }
                        : {}),
                },
            }),

            transformResponse: (
                response: PaginatedMovieApiResponse,
            ): PaginatedMovies => {
                const nextCursor = response.next
                    ? new URL(response.next).searchParams.get('cursor')
                    : null;

                return {
                    movies: response.results.map(
                        ({ cover_image, ...rest }) => ({
                            ...rest,
                            coverImage: cover_image,
                        }),
                    ),
                    nextCursor,
                };
            },

            providesTags: ['Movie'],
        }),

        getMovieBySlug: builder.query<MovieDetails, string>({
            query: (slug) => ({
                url: `${BACKEND_ROUTES.MOVIES}/${slug}/`,
            }),

            transformResponse: ({
                cover_image,
                release_date,
                ...rest
            }: MovieDetailsApiItem): MovieDetails => ({
                ...rest,
                coverImage: cover_image,
                releaseDate: release_date,
            }),

            providesTags: (_res, _err, slug) => [{ type: 'Movie', id: slug }],
        }),
    }),
    overrideExisting: false,
});

export const { useGetMoviesQuery, useGetMovieBySlugQuery } = movieApi;
