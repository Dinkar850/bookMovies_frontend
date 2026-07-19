/**
 * Lightweight cinema representation used in listings
 */
export interface CinemaList {
    /**
     * Unique cinema identifier
     */
    id: number;

    /**
     * Cinema name
     */
    name: string;

    /**
     * Full address of the cinema
     */
    address: string;

    /**
     * City name where cinema is located
     */
    city: string;
}

/**
 * Types for Cinemas specifically in slots, currently same as CinemaList
 */
export type CinemaInSlots = CinemaList;

/**
 * Paginated cinemas structure used by UI
 */
export interface PaginatedCinemas {
    /**
     * List of cinemas for current page
     */
    cinemas: CinemaList[];

    /**
     * Cursor for fetching next page
     */
    nextCursor: string | null;
}
