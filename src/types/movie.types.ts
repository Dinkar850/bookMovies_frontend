/**
 * Base types for each movie
 */
export interface BaseMovie {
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
}

/**
 * Lightweight movie representation used in listings
 */
export interface MovieList extends BaseMovie {
    /**
     * List of genre names
     */
    genres: string[];

    /**
     * Cover image URL in frontend friendly format
     */
    coverImage: string | null;
}

/**
 * Types used for movie response in each slot
 */
export interface MovieInSlots extends BaseMovie {
    /**
     * Available audio languages
     */
    languages: string[];

    /**
     * Movie duration
     */
    duration: string;
}

/**
 * Detailed movie information used in movie detail view
 */
export interface MovieDetails extends MovieList {
    /**
     * Movie release date
     */
    releaseDate: string;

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
 * Paginated movies structure used by UI
 */
export interface PaginatedMovies {
    /**
     * List of movies for current page
     */
    movies: MovieList[];

    /**
     * Cursor for fetching next page
     */
    nextCursor: string | null;
}
