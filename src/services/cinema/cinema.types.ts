/**
 * Single cinema item returned from API
 */
export interface CinemaListApiItem {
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
 * Paginated response structure for cinema list API
 */
export interface PaginatedCinemaApiResponse {
    /**
     * Cursor for next page
     */
    next: string | null;

    /**
     * Cursor for previous page
     */
    previous: string | null;

    /**
     * List of cinema items
     */
    results: CinemaListApiItem[];
}

/**
 * Query params used for fetching cinema list
 */
export interface CinemaQueryParamTypes {
    /**
     * Pagination cursor
     */
    cursor?: string | null;

    /**
     * City identifier filter
     */
    cityId?: number | null;

    /**
     * Search text for cinema name
     */
    search?: string;
}
