import { useEffect, useRef } from 'react';

import { IntersectionObserverArgs } from './useIntersectionObserver.types';

/**
 * @param onIntersect
 * Callback executed when target element intersects viewport
 *
 * @param enabled
 * Enables or disables the intersection observer
 *
 * @param threshold
 * Percentage of target visibility required to trigger intersection
 *
 * @returns
 * Ref to be attached to the target element
 */
export const useIntersectionObserver = ({
    onIntersect,
    enabled = true,
    threshold = 1,
}: IntersectionObserverArgs) => {
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!enabled || !ref.current) return;

        let hasIntersected = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasIntersected) {
                    hasIntersected = true;
                    onIntersect();
                }
            },
            { threshold },
        );

        observer.observe(ref.current);

        return () => observer.disconnect();
    }, [enabled, onIntersect, threshold]);

    return ref;
};
