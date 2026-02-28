import { Seat } from '@types';

/**
 * Types of props for SeatLayout container
 */
export interface SeatStructureProps {
    /***
     * Seats to be rendered
     */
    seats: Seat[];

    /**
     * Number of seats in a row
     */
    seatsPerRow: number;

    /**
     * Number of rows
     */
    seatRows: number;

    /**
     * Selected seat ids
     */
    selectedSeatIds: number[];

    /**
     * Number of seats after which gap is needed
     */
    seatsBeforeCorridor: number;

    /**
     * Whether or not to render row labels
     * @default false
     */
    showRowLabels?: boolean;

    /**
     * Whether or not to show seat labels
     * @default false
     */
    showSeatLabels?: boolean;

    /**
     * Gap between seats in px
     * @default 4
     */
    seatsGap?: number;

    /**
     * Corridor gap size in px
     */
    corridorGap: number;

    /**
     * Function that decides first whether seat will be an actionable button and only then attaches itself with its onClick
     */
    onToggleSeat?: (seatId: number) => void;
}
