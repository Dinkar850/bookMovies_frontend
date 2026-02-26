import { SeatApiItem, SlotDetailsInBooking } from '@services';

/**
 * Booking creation API response structure
 *
 * This represents the exact payload returned by backend (snake_case).
 */
export interface CreateBookingApiResponse {
    /**
     * Unique booking identifier
     */
    id: number;

    /**
     * Booking creation timestamp (ISO datetime string)
     */
    created_at: string;

    /**
     * Current booking status
     * Example: "confirmed", "pending", "cancelled"
     */
    status: string;

    /**
     * Total price for the booking
     */
    total_price: number;

    /**
     * Total number of seats booked
     */
    seat_count: number;

    /**
     * List of booked seats
     */
    seats: SeatApiItem[];
}

export interface BookingListApiResponse extends CreateBookingApiResponse {
    slot: SlotDetailsInBooking;
}
