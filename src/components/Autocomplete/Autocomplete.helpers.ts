import { AutocompleteOption } from './Autocomplete.types';

/**
 * Function that maps any data to AutocompleteOption type to be accepted by autocomplete component
 *
 * @param items Array of data to be mapped
 * @param getKey Function that retrieves the key for mapping option
 * @param getValue Function that retrieves the value for mapping option
 * @returns An array of options with each of type AutocompleteOption
 */
export const autocompleteOptionMapper = <T>(
    items: T[],
    getKey: (item: T) => number,
    getValue: (item: T) => string,
) =>
    items.map(
        (item) =>
            ({
                key: getKey(item),
                value: getValue(item),
            }) satisfies AutocompleteOption,
    );
