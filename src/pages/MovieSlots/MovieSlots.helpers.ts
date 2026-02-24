import { Slot } from '@types';

import { CinemaSlotsGroup } from './MovieSlots.types';

/**
 * Groups slots by cinemas for a movie
 *
 * @param slots Slots array passed to this function
 * @returns Slots response grouped by cinemas for a particular movie
 */
export const groupSlotsByCinema = (slots: Slot[]): CinemaSlotsGroup[] => {
    const map = new Map<number, CinemaSlotsGroup>();

    slots.forEach((slot) => {
        const cinemaId = slot.cinema.id;

        if (!map.has(cinemaId)) {
            map.set(cinemaId, {
                cinema: slot.cinema,
                slots: [slot],
            });
        } else {
            map.get(cinemaId)!.slots.push(slot);
        }
    });

    return Array.from(map.values());
};
