import { ComponentProps } from 'react';

import { STATUS_CODES } from '@constants';

/**
 *  Type of status codes
 */
export type StatusCode = (typeof STATUS_CODES)[keyof typeof STATUS_CODES];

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
    title?: string;

    /**
     * Description of error to be rendered after title
     */
    description?: string;

    /**
     * Text on go back button, does not render if not provided, renders as a link
     */
    buttonText?: string;

    /**
     * Path to which link navigates to, only needed when buttonText if provided
     */
    path?: string;
}

/**
 * Type of config that maps error content to error's status
 */
export interface ErrorConfig {
    /**
     * Config based on status code
     */
    [key: number]: ErrorContent;
}

/**
 * Prop types for Error component
 */
export interface ErrorComponentProps {
    /**
     * Status code of error
     */
    statusCode: StatusCode;

    /**
     * Decides whether or not to render the component in the whole page
     * @default false
     */
    fullScreen?: boolean;
}
