import { mapSeatApiToSeat } from 'services/slot/slot.helpers';

import { BACKEND_ROUTES } from '@constants';
import { baseApi } from '@services';
import { Booking, PaginatedBookings } from '@types';

import {
    BookingQueryParamTypes,
    CreateBookingApiResponse,
    PaginatedBookingApiResponse,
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
                { type: 'Booking', id: 'LIST' },
                { type: 'Slot', id: slotId },
            ],
        }),

        getBookings: builder.query<PaginatedBookings, BookingQueryParamTypes>({
            query: ({ cursor, status, timeframe }) => ({
                url: BACKEND_ROUTES.BOOKINGS,
                method: 'GET',
                params: {
                    ...(cursor ? { cursor } : {}),
                    ...(timeframe?.[0] && {
                        timeframe: timeframe[0],
                    }),
                    ...(status?.[0] && {
                        status: status[0],
                    }),
                },
            }),

            transformResponse: (
                response: PaginatedBookingApiResponse,
            ): PaginatedBookings => {
                const nextCursor = response.next
                    ? new URL(response.next).searchParams.get('cursor')
                    : null;

                return {
                    bookings: response.results.map(
                        ({
                            created_at,
                            seat_count,
                            total_price,
                            slot: {
                                movie: { cover_image, ...movieRest },
                                ...slotRest
                            },
                            seats,
                            ...rest
                        }) => ({
                            createdAt: created_at,
                            seatCount: seat_count,
                            totalPrice: total_price,
                            slot: {
                                movie: {
                                    coverImage: cover_image,
                                    ...movieRest,
                                },
                                ...slotRest,
                            },
                            seats: seats.map(mapSeatApiToSeat),
                            ...rest,
                        }),
                    ),
                    nextCursor,
                };
            },

            providesTags: (result) =>
                result
                    ? [
                          { type: 'Booking', id: 'LIST' },
                          ...result.bookings.map((b) => ({
                              type: 'Booking' as const,
                              id: b.id,
                          })),
                      ]
                    : [{ type: 'Booking', id: 'LIST' }],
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
                { type: 'Booking', id: 'LIST' },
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
