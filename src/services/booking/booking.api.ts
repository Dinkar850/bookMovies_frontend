import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { Booking } from '@types';

import { CreateBookingApiResponse } from './booking.types';

export const bookingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createBooking: builder.mutation<
            Booking,
            { slotId: number; seatIds: number[] }
        >({
            query: ({ slotId, seatIds }) => ({
                url: BACKEND_ROUTES.BOOKINGS,
                method: 'POST',
                body: {
                    slot: slotId,
                    seats: seatIds,
                },
            }),

            transformResponse: (
                response: CreateBookingApiResponse,
            ): Booking => ({
                id: response.id,
                createdAt: response.created_at,
                status: response.status,
                totalPrice: response.total_price,
                seatCount: response.seat_count,
                seats: response.seats.map((seat) => ({
                    id: seat.id,
                    seatRow: seat.seat_row,
                    seatNumber: seat.seat_number,
                    status: seat.status,
                })),
            }),

            invalidatesTags: (_res, _err, { slotId }) => [
                { type: 'Slot', id: slotId },
            ],
        }),
    }),
    overrideExisting: false,
});

export const { useCreateBookingMutation } = bookingApi;
