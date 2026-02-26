import { CinemaId, CinemaInSlots } from './cinema.types';
import { MovieInSlots, MovieSlotInBooking, MovieSlug } from './movie.types';
import { Seat } from './seat.types';

/**
 * Base slot interface
 */
export interface BaseSlot {
    /**
     * Unique slot identifier
     */
    id: number;

    /**
     * Slot start date and time (ISO string)
     */
    schedule: string;

    /**
     * Ticket price for the slot
     */
    price: number;

    /**
     * Slot's language
     */
    language: string;
}

/**
 * Slot representation used in list views
 *
 */
export interface Slot extends BaseSlot {
    /**
     * Minimal movie information required for slot listing
     */
    movie: MovieInSlots;

    /**
     * Minimal cinema information required for slot listing
     */
    cinema: CinemaInSlots;
}

/**
 * Detailed slot representation
 *
 */
export interface SlotDetails extends BaseSlot {
    /**
     * Movie with slug
     */
    movie: MovieSlug;

    /**
     * Cinema with ID
     */
    cinema: CinemaId;

    /**
     * All seats of the slot's cinema
     */
    seats: Seat[];
}

export interface SlotInBooking extends BaseSlot {
    movie: MovieSlotInBooking;
    cinema: CinemaInSlots;
}
