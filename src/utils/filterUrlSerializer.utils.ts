import { FilterSection, SelectedFilters } from '@components';

/**
 * Serializes URL search params into selected filters object
 *
 * @param searchParams
 * URLSearchParams instance usually from location.search
 *
 * @param sections
 * Filter section configuration defining parsing rules
 *
 * @returns
 * Parsed selected filters mapped by query param name
 */
export const filtersSeriazlier = (
    searchParams: URLSearchParams,
    sections: FilterSection[],
): SelectedFilters => {
    const filters: SelectedFilters = {};

    sections.forEach((section) => {
        const params = searchParams.get(section.queryParamName);
        if (!params) return;

        const paramValues =
            section.valueType === 'single'
                ? [params]
                : params.split(',').filter(Boolean);

        const parsedValues = paramValues
            .map(section.serializeValue)
            .filter(
                (v): v is number | string =>
                    v !== null &&
                    v !== undefined &&
                    v !== '' &&
                    !(typeof v === 'number' && Number.isNaN(v)),
            );

        if (parsedValues.length) {
            filters[section.queryParamName] = parsedValues;
        }
    });

    return filters;
};

/**
 * Deserializes selected filters into URL search params
 *
 * @param filters
 * Selected filters mapped by query param name
 *
 * @param sections
 * Filter section configuration defining serialization rules
 *
 * @returns
 * URLSearchParams instance ready to be appended to URL
 */
export const filtersDeserializer = (
    filters: SelectedFilters,
    sections: FilterSection[],
): URLSearchParams => {
    const params = new URLSearchParams();

    sections.forEach((section) => {
        const values = filters[section.queryParamName];
        if (!values || !values.length) return;

        const serialize =
            section.deserializeValue ?? ((v: number | string) => String(v));

        params.set(
            section.queryParamName,
            section.valueType === 'single'
                ? serialize(values[0])
                : values.map(serialize).join(','),
        );
    });

    return params;
};
