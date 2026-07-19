/**
 * Includes all routes
 * @constant
 */
export const ROUTES = {
    ROOT: '/',
    LOGIN: 'login',
    SIGNUP: 'signup',
    MOVIES: 'movies',
    CINEMAS: 'cinemas',
    SLOTS: 'slots',
    USER: 'user',
    SEAT_LAYOUT: 'seat-layout',
    PROFILE: 'profile',
    BOOKINGS: 'bookings',
} as const;

/**
 * Includes all backend routes
 * @constant
 */
export const BACKEND_ROUTES = {
    SIGNUP: 'auth/register/',
    LOGIN: 'auth/login/',
    LOGOUT: 'auth/logout/',
    TOKEN_REFRESH: 'auth/token/refresh/',
    CITIES: 'cities/',
    USER: 'user/',
    MOVIES: 'movies',
    CINEMAS: 'cinemas',
    GENRES: 'genres/',
    LANGUAGES: 'languages/',
    SLOTS: 'slots/',
    BOOKINGS: 'bookings/',
    CANCEL: 'cancel/',
} as const;

/**
 * Param key for search on each url
 * @constant
 */
export const SEARCH_PARAM_KEY = 'search';
