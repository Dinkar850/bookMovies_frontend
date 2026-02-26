import { CinemaListApiItem, MovieSlotInBookingApi } from '@services';

/**
 * Query parameters used for fetching slots
 */
export interface SlotQueryParamTypes {
    /**
     * Filter slots by movie slug
     */
    movies?: string;

    /**
     * Filter slots by cinema id
     */
    cinemaId?: number;

    /**
     * Filter slots by city id
     */
    cityId?: number | null;

    /**
     * Filter slots by date in YYYY-MM-DD format
     */
    date?: string[];
}

/**
 * Seat item returned by the slots API
 */
export interface SeatApiItem {
    /**
     * Unique seat identifier
     */
    id: number;

    /**
     * Row number of the seat
     */
    seat_row: number;

    /**
     * Seat number within the row
     */
    seat_number: number;

    /**
     * Seat's status
     */
    status: 'A' | 'I' | 'B';
}

/**
 * Slot details returned by the API
 */
export interface SlotDetailsApiItem {
    /**
     * Unique slot identifier
     */
    id: number;

    /**
     * Slot start date and time
     */
    schedule: string;

    /**
     * Ticket price for the slot
     */
    price: number;

    /**
     * Language of the slot
     */
    language: string;

    /**
     * Movie information for the slot
     */
    movie: {
        /**
         * Movie slug used for routing
         */
        slug: string;
    };

    /**
     * Cinema information for the slot
     */
    cinema: {
        /**
         * Unique cinema identifier
         */
        id: number;
    };

    /**
     * Seats of slot's cinema
     */
    seats: SeatApiItem[];
}

export interface SlotDetailsInBooking {
    /**
     * Unique slot identifier
     */
    id: number;

    /**
     * Slot start date and time
     */
    schedule: string;

    /**
     * Ticket price for the slot
     */
    price: number;

    /**
     * Language of the slot
     */
    language: string;

    movie: MovieSlotInBookingApi;

    cinema: CinemaListApiItem;
}
