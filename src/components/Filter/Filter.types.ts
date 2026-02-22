export interface FilterItem {
    /**
     * Unique identifier for the filter item
     */
    key: number;

    /**
     * Display value for the filter item
     */
    value: string;
}

/**
 * Configuration for a single filter section
 */
export interface FilterSection {
    /**
     * Title displayed for the filter section
     */
    title: string;

    /**
     * Unique query param key used in URL
     */
    queryParamName: string;

    /**
     * UI control type used to render the filter
     */
    uiType: 'chips' | 'date';

    /**
     * Selection behavior for the filter values
     */
    valueType: 'single' | 'multiple';

    /**
     * List of selectable items used only for chips UI
     */
    items?: FilterItem[];

    /**
     * Converts raw string value into serializable form
     */
    serializeValue: (raw: string) => number | string;

    /**
     * Converts serialized value back into string form
     */
    deserializeValue?: (value: number | string) => string;
}

/**
 * Selected filter values mapped by query param name
 */
export type SelectedFilters = Record<string, (number | string)[]>;

/**
 * Props for Filter component
 */
export interface FilterProps {
    /**
     * List of filter sections to render
     */
    sections: FilterSection[];

    /**
     * Currently selected filter values
     */
    selected: SelectedFilters;

    /**
     * Emits selected filter ids per section
     */
    onChange?: (selected: SelectedFilters) => void;

    /**
     * Whether or not to display filters title
     */
    displayFilterTitle?: boolean;

    /**
     * Whether to render a close icon on the filter component
     */
    renderCloseIcon?: boolean;

    /**
     * Function to be performed on clicking close icon if present
     */
    onClose?: () => void;

    /**
     * Optional external reset trigger such as city change
     */
    resetKey?: number | null;
}
