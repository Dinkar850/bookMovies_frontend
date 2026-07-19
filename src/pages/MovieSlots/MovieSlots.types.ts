import { CinemaInSlots, Slot } from '@types';

/**
 * Types for slot response grouped by cinemas
 */
export interface CinemaSlotsGroup {
    /**
     * Cinema containing grouped slots
     */
    cinema: CinemaInSlots;

    /**
     * Slots in each cinema
     */
    slots: Slot[];
}
