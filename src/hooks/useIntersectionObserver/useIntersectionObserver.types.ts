/**
 * Arguments for useIntersectionObserver hook
 */
export interface IntersectionObserverArgs {
    /**
     * Callback executed when target element intersects viewport
     */
    onIntersect: () => void;

    /**
     * Enables or disables the intersection observer
     */
    enabled?: boolean;

    /**
     * Percentage of target visibility required to trigger intersection
     */
    threshold?: number;
}
