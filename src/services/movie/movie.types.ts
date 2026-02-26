/**
 * Movie list item as returned by backend API
 * Uses snake_case keys
 */
export interface MovieListApiItem {
    /**
     * Unique movie identifier
     */
    id: number;

    /**
     * Movie title
     */
    name: string;

    /**
     * URL friendly movie identifier
     */
    slug: string;

    /**
     * List of genre names
     */
    genres: string[];

    /**
     * Cover image URL in backend format
     */
    cover_image: string | null;
}

/**
 * Movie details item as returned by backend API
 */
export interface MovieDetailsApiItem extends MovieListApiItem {
    /**
     * Movie release date in backend format
     */
    release_date: string;

    /**
     * Movie duration
     */
    duration: string;

    /**
     * Available audio languages
     */
    languages: string[];

    /**
     * Full movie description
     */
    description: string;
}

/**
 * Paginated response returned by movie list API
 */
export interface PaginatedMovieApiResponse {
    /**
     * URL for next page
     */
    next: string | null;

    /**
     * URL for previous page
     */
    previous: string | null;

    /**
     * Raw movie list from backend
     */
    results: MovieListApiItem[];
}

export interface MovieSlotInBookingApi {
    /**
     * Unique movie identifier
     */
    id: number;

    /**
     * Movie title
     */
    name: string;

    /**
     * URL friendly movie identifier
     */
    slug: string;

    /**
     * List of language names
     */
    languages: string[];

    /**
     * Cover image URL in backend format
     */
    cover_image: string | null;

    duration: string;
}

/**
 * Query parameters accepted by movie list API
 */
export interface MovieQueryParamTypes {
    /**
     * Selected city identifier
     */
    cityId?: number | null;

    /**
     * Pagination cursor
     */
    cursor?: string | null;

    /**
     * Release date filter
     */
    releaseDate?: string[];

    /**
     * Selected genre identifiers
     */
    genre?: number[];

    /**
     * Selected language identifiers
     */
    language?: number[];

    /**
     * Search query text
     */
    search?: string;
}
