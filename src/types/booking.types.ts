import { Seat } from './seat.types';
import { SlotInBooking } from './slot.types';

/**
 * Payload for creating a booking
 */
export interface CreateBookingRequest {
    /**
     * Slot ID for which booking is made
     */
    slotId: number;

    /**
     * Array of selected seat IDs
     */
    seatIds: number[];
}

/**
 * Booking model used in frontend after successful booking
 */
export interface Booking {
    /**
     * Unique booking identifier
     */
    id: number;

    /**
     * Booking creation timestamp (ISO datetime string)
     */
    createdAt: string;

    /**
     * Current booking status
     */
    status: string;

    /**
     * Total price paid for the booking
     */
    totalPrice: number;

    /**
     * Number of seats booked
     */
    seatCount: number;

    /**
     * List of booked seats
     */
    seats: Seat[];
}

/**
 * Booking status codes returned by backend
 */
export enum BookingStatusCodes {
    /**
     * Booking is confirmed
     */
    BOOKED = 'B',

    /**
     * Booking has been cancelled
     */
    CANCELLED = 'C',
}

/**
 * Human-readable labels for booking status codes
 *
 * Used only for UI display purposes
 */
export const BookingStatusLabels: Record<BookingStatusCodes, string> = {
    [BookingStatusCodes.BOOKED]: 'booked',
    [BookingStatusCodes.CANCELLED]: 'cancelled',
};

/**
 * Timeframe categories used for filtering bookings
 */
export enum BookingTimeframe {
    /**
     * Future bookings that are yet to occur
     */
    UPCOMING = 'upcoming',

    /**
     * Bookings that have already occurred
     */
    PAST = 'past',
}

/**
 * Booking model used in booking list views
 *
 * Extends the base Booking model with slot information
 */
export interface BookingList extends Booking {
    /**
     * Slot details associated with the booking
     */
    slot: SlotInBooking;
}

/**
 * Paginated bookings response structure
 */
export interface PaginatedBookings {
    /**
     * List of bookings for the current page
     */
    bookings: BookingList[];

    /**
     * Cursor for fetching the next page of bookings
     * Null when no more pages are available
     */
    nextCursor: string | null;
}
