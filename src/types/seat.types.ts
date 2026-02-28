/**
 * Types for seats
 */
export interface Seat {
    /**
     * Id for seat
     */
    id: number;

    /**
     * Seat number in that row
     */
    seatNumber: number;

    /**
     * Row number of seat
     */
    seatRow: number;

    /**
     * Status of each seat
     */
    status: 'A' | 'I' | 'B';
}
