import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { Slot, SlotDetails } from '@types';

import { mapSeatApiToSeat } from './slot.helpers';
import { SlotDetailsApiItem, SlotQueryParamTypes } from './slot.types';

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

        getSlotDetails: builder.query<SlotDetails, number>({
            query: (slotId) => ({
                url: `${BACKEND_ROUTES.SLOTS}${slotId}/`,
            }),
            transformResponse: (response: SlotDetailsApiItem): SlotDetails => ({
                id: response.id,
                schedule: response.schedule,
                price: response.price,
                language: response.language,
                movie: { slug: response.movie.slug },
                cinema: { id: response.cinema.id },
                seats: response.seats.map(mapSeatApiToSeat),
                bookedSeats: response.booked_seats.map(mapSeatApiToSeat),
                activeSeats: response.active_seats.map(mapSeatApiToSeat),
            }),
            providesTags: (_res, _err, id) => [{ type: 'Slot', id }],
        }),
    }),
    overrideExisting: false,
});

export const { useGetSlotsQuery, useGetSlotDetailsQuery } = slotsApi;
