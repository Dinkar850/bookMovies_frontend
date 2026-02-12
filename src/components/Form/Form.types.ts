import { ReactNode } from 'react';

import { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form';
import { AnyObjectSchema } from 'yup';

/**
 * Defines the type of input field being included
 */
export type FieldType = 'text' | 'email' | 'password';

/**
 * Defines the type of autocomplete tokens used by browser for recognising auto generated fields
 */
export type InputAutocomplete =
    | 'name'
    | 'given-name'
    | 'family-name'
    | 'email'
    | 'current-password'
    | 'new-password'
    | 'tel-national'
    | 'off';

/**
 * Defines the type of each field to be rendered in the form
 */
export interface FormField<T extends FieldValues> {
    /**
     * Name of the field used by `react-hook-form` for managing each input
     */
    name: FieldPath<T>;

    /**
     * Label to be displayed on top of each field defining the field
     */
    label: string;

    /**
     * Type of the input field to be generated, renders a `PasswordField` when type equals 'password'
     */
    type: FieldType;

    /**
     * Optional icon at the start of each field
     */
    startIcon?: ReactNode;

    /**
     * Optional icon at the end of each field
     */
    endIcon?: ReactNode;

    /**
     * Placeholder text to be rendered at each field
     */
    placeholderText: string;

    /**
     * Autocomplete token to be used by each field
     */
    autocomplete: InputAutocomplete;
}

/**
 * Defines types for the config used by whole form
 */
export interface FormConfig<T extends FieldValues> {
    /**
     * An array of fields to be rendered in the form
     */
    fields: FormField<T>[];

    /**
     * Validation schema used by the form's resolver (Yup)
     */
    validationSchema: AnyObjectSchema;

    /**
     * Label to be displayed on the submit button
     */
    submitLabel: string;
}

/**
 * Defines type of the whole form
 */
export interface FormProps<T extends FieldValues> {
    /**
     * Config to be used by the form for rendering and validation
     */
    config: FormConfig<T>;

    /**
     * Function that handles action on submission of the form
     *
     * @param data Data returned by the form with each field
     * @returns A promise to be resolved when submission happens
     */

    onSubmit: (data: T, setError: UseFormSetError<T>) => void | Promise<void>;
}
