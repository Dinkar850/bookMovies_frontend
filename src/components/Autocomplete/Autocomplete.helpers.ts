import { AutocompleteOption } from './Autocomplete.types';

/**
 * Maps an array of items of type `T` to an array of `AutocompleteOption`.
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
