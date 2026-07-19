import { ComponentProps, ReactNode } from 'react';

import { STATUS_CODES } from '@constants';

/**
 * Configuration for an action button shown in error UI
 */
export interface ButtonConfig {
    /**
     * Button label text
     */
    text: string;

    /**
     * Navigation path for the button
     */
    path: string;
}

/**
 * Supported HTTP error status codes
 */
export type ErrorCodes =
    | typeof STATUS_CODES.INTERNAL_SERVER_ERROR
    | typeof STATUS_CODES.NOT_FOUND;

/**
 * Base content shared between page and inline errors
 */
export interface ErrorBaseContent {
    /**
     * Main error title
     */
    title: string;

    /**
     * Error description message
     */
    description: string;

    /**
     * Optional CTA button configuration
     */
    buttonConfig?: ButtonConfig;
}

/**
 * Content configuration for full error pages
 */
export interface ErrorPageContent extends ErrorBaseContent {
    /**
     * Optional image props for page error illustration
     */
    image?: ComponentProps<'img'>;
}

/**
 * Content configuration for inline error blocks
 */
export interface ErrorInlineContent extends ErrorBaseContent {
    /**
     * Optional custom media element like icon or loader
     */
    media?: ReactNode;
}

/**
 * Mapping of error codes to page and inline configurations
 */
export type ErrorConfig = Record<
    ErrorCodes,
    {
        /**
         * Full page error configuration
         */
        page: ErrorPageContent;

        /**
         * Inline error configuration
         */
        inline: ErrorInlineContent;
    }
>;

/**
 * Props for rendering error as a full page
 */
export interface ErrorPageProps {
    /**
     * Render variant set to page
     */
    variant: 'page';

    /**
     * HTTP status code for the error
     */
    statusCode: ErrorCodes;

    /**
     * Whether to occupy full viewport
     */
    fullScreen?: boolean;

    /**
     * Override default page content partially
     */
    customContent?: Partial<ErrorPageContent>;
}

/**
 * Props for rendering error inline within layouts
 */
export interface ErrorInlineProps {
    /**
     * Render variant set to inline
     */
    variant: 'inline';

    /**
     * HTTP status code for the error
     */
    statusCode: ErrorCodes;

    /**
     * Whether to occupy full viewport
     */
    fullScreen?: boolean;

    /**
     * Center the inline error content
     */
    positionCenter?: boolean;

    /**
     * Opacity level for inline error
     */
    opacity?: number;

    /**
     * Override default inline content partially
     */
    customContent?: Partial<ErrorInlineContent>;
}

/**
 * Style related props shared across error variants
 */
export interface ErrorStyleProps {
    /**
     * Whether container spans full viewport
     */
    fullScreen?: boolean;

    /**
     * Whether content is centered
     */
    positionCenter?: boolean;

    /**
     * Opacity level applied to error container
     */
    opacity?: number;
}

/**
 * Union type for all error component props
 */
export type ErrorComponentProps = ErrorPageProps | ErrorInlineProps;
