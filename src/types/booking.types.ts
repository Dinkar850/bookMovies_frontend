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

export interface BookingList extends Booking {
    slot: SlotInBooking;
}
