import { SeatApiItem, SlotDetailsInBooking } from '@services';
import { BookingStatusCodes } from '@types';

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

/**
 * Paginated response returned by bookking list API
 */
export interface PaginatedBookingApiResponse {
    /**
     * URL for next page
     */
    next: string | null;

    /**
     * URL for previous page
     */
    previous: string | null;

    /**
     * Actual booking list from response
     */
    results: BookingListApiResponse[];
}

export interface BookingQueryParamTypes {
    /**
     * Pagination cursor
     */
    cursor?: string | null;

    /**
     * Status of booking (cancelled or booked)
     */
    status?: BookingStatusCodes;

    /**
     * Timeframe of booking
     */
    timeframe?: 'upcoming' | 'past';
}
