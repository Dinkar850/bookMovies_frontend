import { FilterItem } from './Filter.types';

/**
 * Generic mapper to convert any data into FilterItem
 *
 * @param items Array of raw data
 * @param getKey Function to extract numeric key
 * @param getValue Function to extract display value
 */
export const filterItemMapper = <T>(
    items: T[],
    getKey: (item: T) => number,
    getValue: (item: T) => string,
): FilterItem[] =>
    items.map((item) => ({
        key: getKey(item),
        value: getValue(item),
    }));
