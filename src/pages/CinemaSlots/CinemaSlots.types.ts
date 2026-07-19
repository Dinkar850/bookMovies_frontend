import { MovieInSlots, Slot } from '@types';

/**
 * Types for slot response grouped by movies
 */
export interface MovieSlotsGroup {
    /**
     * Movie containing grouped slots
     */
    movie: MovieInSlots;

    /**
     * Slots in each movie
     */
    slots: Slot[];
}
