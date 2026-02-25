import { SeatStatus } from '@components';
import { Seat } from '@types';

import { BuildSeatRowMapArgs } from './SeatStructure.types';

export const buildSeatRowMap = ({
    seats,
    activeSeats,
    selectedSeatIds,
    bookedSeats,
}: BuildSeatRowMapArgs): Map<number, Array<Seat & { status: SeatStatus }>> => {
    const activeSet = new Set(activeSeats.map((s) => s.id));
    const bookedSet = new Set(bookedSeats.map((s) => s.id));
    const selectedSet = new Set(selectedSeatIds);

    const rowMap = new Map<number, Array<Seat & { status: SeatStatus }>>();

    seats.forEach((seat) => {
        let status: SeatStatus = 'reserved';

        if (activeSet.has(seat.id)) {
            status = 'active';
        }

        if (bookedSet.has(seat.id)) {
            status = 'reserved';
        }

        if (selectedSet.has(seat.id)) {
            status = 'selected';
        }

        if (!rowMap.has(seat.seatRow)) {
            rowMap.set(seat.seatRow, []);
        }

        rowMap.get(seat.seatRow)!.push({
            ...seat,
            status,
        });
    });

    rowMap.forEach((rowSeats) =>
        rowSeats.sort((a, b) => a.seatNumber - b.seatNumber),
    );

    return rowMap;
};
