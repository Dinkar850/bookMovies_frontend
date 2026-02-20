import {
    AutocompleteProps as MuiAutocompleteProps,
    SvgIconTypeMap,
} from '@mui/material';
import { OverridableComponent } from '@mui/material/OverridableComponent';

/**
 * Represents a single option in the CustomAutocomplete component
 */
export interface AutocompleteOption {
    /**
     * Defines the key of the option
     */
    key: number;

    /**
     * The label of the option
     * This is what displayed at each option of the autocomplete component
     */
    value: string;
}

/**
 * Props for the Autocomplete component.
 *
 * Extends MUI's AutocompleteProps but overrides `options` and `renderInput`.
 */
export interface AutocompleteProps
    extends Omit<
        MuiAutocompleteProps<AutocompleteOption, false, false, false>,
        'options' | 'renderInput' | 'onSelect'
    > {
    /**
     * Array of options to display in the autocomplete.
     * Each option should have `key` (displayed) and `value` (used for navigation or identification).
     */
    options: AutocompleteOption[];

    /**
     * Text to display when the autocomplete is loading.
     * @default 'Loading'
     */
    loadingText?: string;

    /**
     * Custom Popper style class
     */
    popperClassName?: string;

    /**
     * Gap between input field and options list in px
     * @default 0
     */
    offset?: number;

    /**
     * Text to display when no options are found.
     * @default 'No results found'
     */
    noOptionsText?: string;

    /**
     * Number of options to be rendered in list if provided
     */
    optionsPerList?: number;

    /**
     * Time in milliseconds to debounce input changes before filtering options.
     * @default 0
     */
    debounceTime?: number;

    /**
     * Placeholder text for the input field.
     * @default 'Search'
     */
    inputPlaceholderText?: string;

    /**
     * Optional icon component to render at the start of the input field.
     */
    InputStartIcon?: OverridableComponent<SvgIconTypeMap<unknown, 'svg'>>;

    /**
     * Optional icon component to render at the end of the input field.
     */
    InputEndIcon?: OverridableComponent<SvgIconTypeMap<unknown, 'svg'>>;
}
