import { NamedEntity } from '@types';

/**
 * Base props for cinema API response
 */
export interface BaseCinemaProps {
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
}

/**
 * Single cinema item returned from API for list
 */
export interface CinemaListApiItem extends BaseCinemaProps {
    /**
     * City name where cinema is located
     */
    city: string;
}

/**
 * Single cinema item with cinema details returned from API response
 */
export interface CinemaDetailsApiItem extends BaseCinemaProps {
    /**
     * City details with ID
     */
    city: NamedEntity;

    /**
     * Total rows in cinema
     */
    rows: number;

    /**
     * Total seats per row in cinema
     */
    seats_per_row: number;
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
