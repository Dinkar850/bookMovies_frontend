import { useEffect, useState } from 'react';

/**
 * Hook for debouncing input value
 *
 * @param value Value that needs to be debounced
 * @param delay Delay on debounce
 * @returns Debounced value after set delay
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
}
