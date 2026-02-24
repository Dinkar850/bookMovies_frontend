/**
 * Query parameters used for fetching slots
 */
export interface SlotQueryParamTypes {
    /**
     * Filter slots by movie slug
     */
    movies?: string;

    /**
     * Filter slots by cinema id
     */
    cinemaId?: number;

    /**
     * Filter slots by city id
     */
    cityId?: number | null;

    /**
     * Filter slots by date in YYYY-MM-DD format
     */
    date?: string[];
}
