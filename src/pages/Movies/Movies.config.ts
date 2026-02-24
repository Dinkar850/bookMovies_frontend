import { FilterSection } from '@components';
import { filterItemMapper } from '@components';

export const createMoviesFilterConfig = ({
    genres,
    languages,
}: {
    genres: { id: number; name: string }[];
    languages: { id: number; name: string }[];
}): FilterSection[] => {
    const genreItems = filterItemMapper(
        genres,
        (g) => g.id,
        (g) => g.name,
    );

    const languageItems = filterItemMapper(
        languages,
        (l) => l.id,
        (l) => l.name,
    );

    return [
        {
            title: 'Languages',
            queryParamName: 'language',
            uiType: 'chips',
            valueType: 'multiple',
            items: languageItems,

            serializeValue: (item) =>
                languageItems.find((i) => i.value === item)?.key ?? NaN,

            deserializeValue: (value) =>
                languageItems.find((i) => i.key === value)?.value ?? '',
        },

        {
            title: 'Genres',
            queryParamName: 'genre',
            uiType: 'chips',
            valueType: 'multiple',
            items: genreItems,

            serializeValue: (item) =>
                genreItems.find((i) => i.value === item)?.key ?? NaN,

            deserializeValue: (value) =>
                genreItems.find((i) => i.key === value)?.value ?? '',
        },

        {
            title: 'Release Date',
            queryParamName: 'releaseDate',
            uiType: 'date',
            valueType: 'single',
            serializeValue: (date) => date,
            deserializeValue: String,
        },
    ];
};
