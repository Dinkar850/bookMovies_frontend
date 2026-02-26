import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { Booking, BookingList } from '@types';

import {
    BookingListApiResponse,
    CreateBookingApiResponse,
} from './booking.types';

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

        getBookings: builder.query<BookingList[], void>({
            query: () => ({
                url: BACKEND_ROUTES.BOOKINGS,
                method: 'GET',
            }),

            transformResponse: (
                response: BookingListApiResponse[],
            ): BookingList[] =>
                response.map((booking) => ({
                    id: booking.id,
                    createdAt: booking.created_at,
                    status: booking.status,
                    totalPrice: booking.total_price,
                    seatCount: booking.seat_count,

                    slot: {
                        ...booking.slot,
                        movie: {
                            ...booking.slot.movie,
                            coverImage: booking.slot.movie.cover_image,
                        },
                    },

                    seats: booking.seats.map((seat) => ({
                        id: seat.id,
                        seatRow: seat.seat_row,
                        seatNumber: seat.seat_number,
                    })),
                })),

            providesTags: ['Booking'],
        }),

        cancelBooking: builder.mutation<
            void,
            { bookingId: number; slotId: number }
        >({
            query: ({ bookingId }) => ({
                url: `${BACKEND_ROUTES.BOOKINGS}${bookingId}/${BACKEND_ROUTES.CANCEL}`,
                method: 'PATCH',
            }),

            invalidatesTags: (_res, _err, { bookingId, slotId }) => [
                { type: 'Booking' },
                { type: 'Booking', id: bookingId },
                { type: 'Slot', id: slotId },
            ],
        }),
    }),

    overrideExisting: false,
});

export const {
    useCreateBookingMutation,
    useGetBookingsQuery,
    useCancelBookingMutation,
} = bookingApi;
