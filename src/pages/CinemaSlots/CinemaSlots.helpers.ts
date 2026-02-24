import { Slot } from '@types';

import { MovieSlotsGroup } from './CinemaSlots.types';

/**
 * Groups slots by movies for a cinema
 *
 * @param slots Slots array passed to this function
 * @returns Slots response grouped by movies for a particular cinema
 */
export const groupSlotsByMovies = (slots: Slot[]): MovieSlotsGroup[] => {
    const map = new Map<number, MovieSlotsGroup>();

    slots.forEach((slot) => {
        const movieId = slot.movie.id;

        if (!map.has(movieId)) {
            map.set(movieId, {
                movie: slot.movie,
                slots: [slot],
            });
        } else {
            map.get(movieId)!.slots.push(slot);
        }
    });

    return Array.from(map.values());
};
