import { ComponentProps } from 'react';

import { STATUS_CODES } from '@constants';

/**
 * Configuration for button used for redirection to home
 */
export interface ButtonConfig {
    /**
     * Text on go back button, does not render is not provided, renders as a link
     */
    text?: string;

    /**
     * Path to which link navigates to, only needed when buttonText if provided
     */
    path?: string;
}

/**
 * Config types for content of Error component specific to status code
 */
export interface ErrorContent {
    /**
     * Props for image related to error, takes image props
     */
    image?: ComponentProps<'img'>;

    /**
     * Title of error to be displayed
     */
    title: string;

    /**
     * Description of error to be rendered after title
     */
    description: string;

    /**
     * Configuration for button used for redirection to home
     */
    buttonConfig?: ButtonConfig;
}

/**
 * Type for each error code for which a config is present
 */
export type ErrorCodes =
    | typeof STATUS_CODES.INTERNAL_SERVER_ERROR
    | typeof STATUS_CODES.NOT_FOUND;

/**
 * Type of config that maps error content to error's status
 */
export type ErrorConfig = Partial<Record<ErrorCodes, ErrorContent>>;

/**
 * Prop types for Error component
 */
export interface ErrorComponentProps {
    /**
     * Status code of error
     */
    statusCode: ErrorCodes;

    /**
     * Decides whether or not to render the component in the whole page
     * @default false
     */
    fullScreen?: boolean;
}
