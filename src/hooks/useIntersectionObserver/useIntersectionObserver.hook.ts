import { useEffect, useRef } from 'react';

import { IntersectionObserverArgs } from './useIntersectionObserver.types';

export const useIntersectionObserver = ({
    onIntersect,
    enabled = true,
    threshold = 1,
}: IntersectionObserverArgs) => {
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!enabled || !ref.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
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
