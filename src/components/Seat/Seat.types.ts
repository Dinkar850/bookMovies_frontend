import { BoxProps } from '@mui/material';

/**
 * Type for status of seats
 */
export type SeatStatus = 'active' | 'reserved' | 'selected';

/**
 * Types of props for seat component
 */
export interface SeatProps extends BoxProps {
    /**
     * Seat's id
     */
    seatId?: number;

    /**
     * Size (height and width) of seat in px
     * @default 25
     */
    size?: number;

    /**
     * Status of each seat
     */
    status: SeatStatus;

    /**
     * Label inside seat if provided
     */
    label?: string | number;

    /**
     * Label's font size in px
     * @default 10
     */
    labelSize?: number;

    /**
     * Triggers action upon seat selection
     *
     * @param seatId Id of selected seat
     */
    onToggleSeat?: (seatId: number) => void;
}
