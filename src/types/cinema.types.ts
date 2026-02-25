import { NamedEntity } from './core.types';

/**
 * Types for Cinema with only ID for obtaining cinema that can be searched upon from a different request
 */
export interface CinemaId {
    /**
     * Unique cinema identifier
     */
    id: number;
}

/**
 * Base props for Cinema
 */
export interface BaseCinema extends CinemaId {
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
 * Lightweight cinema representation used in listings
 */
export interface CinemaList extends BaseCinema {
    /**
     * City name where cinema is located
     */
    city: string;
}

export interface CinemaDetails extends BaseCinema {
    /**
     * City shows id and name for proper filtering
     */
    city: NamedEntity;

    /**
     * Total rows in cinema
     */
    rows: number;

    /**
     * Total seats per row in cinema
     */
    seatsPerRow: number;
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
