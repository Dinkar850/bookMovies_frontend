import { CinemaInSlots } from './cinema.types';
import { MovieInSlots } from './movie.types';

/**
 * Slot representation used in movie and cinema slots view
 */
export interface Slot {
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
     * Movie information used only for slots
     */
    movie: MovieInSlots;

    /**
     * Cinema information used only for slots
     */
    cinema: CinemaInSlots;
}
