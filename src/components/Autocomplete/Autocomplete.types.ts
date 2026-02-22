import { ReactNode } from 'react';

import { AutocompleteProps as MuiAutocompleteProps } from '@mui/material';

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
export interface AutocompleteProps<Freesolo extends boolean = false>
    extends Omit<
        MuiAutocompleteProps<AutocompleteOption, false, false, Freesolo>,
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
     * Placeholder text for the input field.
     * @default 'Search'
     */
    inputPlaceholderText?: string;

    /**
     * Optional react element to be rendered at the start of autocomplete text field
     */
    inputStartElement?: ReactNode;

    /**
     * Optional react element to be rendered at the end of autocomplete text field
     */
    inputEndElement?: ReactNode;
}
