import { Seat } from '@types';

import { SeatApiItem } from './slot.types';

/**
 * Mapper for mapping each seat response to fe side seat types
 *
 * @param seat Seat from api response
 * @returns Seat mapped or transformed to types present in frontend for the same
 */
export const mapSeatApiToSeat = (seat: SeatApiItem): Seat => ({
    id: seat.id,
    seatRow: seat.seat_row,
    seatNumber: seat.seat_number,
    status: seat.status,
});
