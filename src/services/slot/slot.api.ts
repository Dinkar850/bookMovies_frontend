import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { Slot } from '@types';

import { SlotQueryParamTypes } from './slot.types';

export const slotsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getSlots: builder.query<Slot[], SlotQueryParamTypes>({
            query: ({ movies, cinemaId, cityId, date }) => ({
                url: `${BACKEND_ROUTES.SLOTS}`,
                params: {
                    ...(movies ? { movies } : {}),
                    ...(cinemaId ? { cinema_id: cinemaId } : {}),
                    ...(cityId ? { city_id: cityId } : {}),
                    ...(date?.[0] && {
                        date: date[0],
                    }),
                },
            }),

            providesTags: ['Slot'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetSlotsQuery } = slotsApi;
